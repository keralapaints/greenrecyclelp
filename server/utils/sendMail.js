const { Resend } = require('resend');

let client = null;

const getClient = () => {
  if (!client) client = new Resend(process.env.RESEND_API_KEY);
  return client;
};

const esc = (v = '') =>
  String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const row = (label, value) => `
  <tr>
    <td style="padding:10px 14px;background:#f4f7f1;border-bottom:1px solid #e3e9de;font:600 13px/1.4 Arial,sans-serif;color:#1c4529;width:150px;">${esc(label)}</td>
    <td style="padding:10px 14px;border-bottom:1px solid #e3e9de;font:400 14px/1.5 Arial,sans-serif;color:#243024;">${esc(value) || '—'}</td>
  </tr>`;

/** Notification email to the company */
const buildNotificationHtml = (d) => `
<div style="background:#eef2ea;padding:28px 0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #dde5d8;">
    <tr>
      <td style="background:#1c4529;padding:22px 24px;">
        <div style="font:700 19px/1.3 Arial,sans-serif;color:#ffffff;">Green Recycle Mission</div>
        <div style="font:400 13px/1.4 Arial,sans-serif;color:#b7d6bd;margin-top:4px;">New enquiry from the website</div>
      </td>
    </tr>
    <tr><td style="padding:22px 24px 8px;font:400 15px/1.6 Arial,sans-serif;color:#243024;">
      You have received a new enquiry. Details are below.
    </td></tr>
    <tr><td style="padding:8px 24px 22px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e3e9de;border-radius:10px;overflow:hidden;">
        ${row('Name', d.name)}
        ${row('Email', d.email)}
        ${row('Phone', d.phone)}
        ${row('City', d.city)}
        ${row('Service', d.service)}
        ${row('Message', d.message)}
        ${row('Received', new Date(d.createdAt || Date.now()).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }))}
      </table>
    </td></tr>
    <tr><td style="padding:0 24px 24px;">
      <a href="mailto:${esc(d.email)}" style="display:inline-block;background:#9b2d1f;color:#fff;text-decoration:none;padding:11px 22px;border-radius:999px;font:600 14px Arial,sans-serif;">Reply to ${esc(d.name)}</a>
    </td></tr>
    <tr><td style="background:#f4f7f1;padding:14px 24px;font:400 12px/1.5 Arial,sans-serif;color:#5d6b5d;">
      Sent automatically from the Green Recycle Mission landing page.
    </td></tr>
  </table>
</div>`;

/** Thank-you auto reply to the enquirer */
const buildAutoReplyHtml = (d) => `
<div style="background:#eef2ea;padding:28px 0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #dde5d8;">
    <tr><td style="background:#1c4529;padding:22px 24px;font:700 19px/1.3 Arial,sans-serif;color:#ffffff;">Green Recycle Mission</td></tr>
    <tr><td style="padding:24px;font:400 15px/1.7 Arial,sans-serif;color:#243024;">
      <p style="margin:0 0 14px;">Hi ${esc(d.name)},</p>
      <p style="margin:0 0 14px;">Thank you for reaching out to <strong>Green Recycle Mission</strong>. We have received your enquiry and our team will get back to you shortly.</p>
      <p style="margin:0 0 6px;font:600 13px Arial,sans-serif;color:#1c4529;">Your message</p>
      <p style="margin:0 0 18px;padding:12px 14px;background:#f4f7f1;border-left:3px solid #2d6a3f;border-radius:6px;">${esc(d.message) || 'No additional message'}</p>
      <p style="margin:0;">Warm regards,<br/>Team Green Recycle Mission</p>
    </td></tr>
    <tr><td style="background:#f4f7f1;padding:14px 24px;font:400 12px/1.5 Arial,sans-serif;color:#5d6b5d;">
      This is an automated confirmation — please do not reply to this email.
    </td></tr>
  </table>
</div>`;

const sendEnquiryMails = async (doc) => {
  const resend = getClient();
  const from = process.env.MAIL_FROM;
  const to = (process.env.MAIL_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const notify = await resend.emails.send({
    from,
    to,
    replyTo: doc.email,
    subject: `New Enquiry — ${doc.name} (${doc.service})`,
    html: buildNotificationHtml(doc),
    text: `New enquiry\n\nName: ${doc.name}\nEmail: ${doc.email}\nPhone: ${doc.phone}\nCity: ${doc.city}\nService: ${doc.service}\nMessage: ${doc.message}`,
  });

  if (notify.error) {
    throw new Error(notify.error.message || JSON.stringify(notify.error));
  }

  if (String(process.env.SEND_AUTOREPLY || 'false') === 'true') {
    try {
      const ack = await resend.emails.send({
        from,
        to: doc.email,
        subject: 'We received your enquiry — Green Recycle Mission',
        html: buildAutoReplyHtml(doc),
        text: `Hi ${doc.name},\n\nThank you for contacting Green Recycle Mission. We have received your enquiry and will get back to you shortly.\n\nTeam Green Recycle Mission`,
      });
      if (ack.error) console.warn('⚠️  Auto-reply failed:', ack.error.message);
    } catch (e) {
      console.warn('⚠️  Auto-reply failed:', e.message);
    }
  }
};

const verifyMailer = async () => {
  if (!process.env.RESEND_API_KEY) {
    console.warn('⚠️  RESEND_API_KEY is missing — enquiry mail will fail');
    return;
  }
  if (!process.env.MAIL_FROM || !process.env.MAIL_TO) {
    console.warn('⚠️  MAIL_FROM or MAIL_TO is missing — enquiry mail will fail');
    return;
  }
  console.log('✅ Resend configured (sends over HTTPS, no SMTP ports needed)');
};

module.exports = { sendEnquiryMails, verifyMailer };
