const { validationResult } = require('express-validator');
const Enquiry = require('../models/Enquiry');
const { sendEnquiryMails } = require('../utils/sendMail');

// POST /api/enquiry
exports.createEnquiry = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Please check the highlighted fields.',
      errors: errors.array().map((e) => ({ field: e.path, msg: e.msg })),
    });
  }

  // Honeypot — bots fill hidden fields, humans do not
  if (req.body.company) {
    return res.status(200).json({ success: true, message: 'Thank you! We will contact you shortly.' });
  }

  try {
    const { name, email, phone, city, service, message } = req.body;

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      city,
      service,
      message,
      ip: req.headers['x-forwarded-for'] || req.ip || '',
      userAgent: req.get('user-agent') || '',
    });

    // Mail must never block the user's success response
    sendEnquiryMails(enquiry)
      .then(async () => {
        await Enquiry.findByIdAndUpdate(enquiry._id, { mailSent: true });
        console.log(`📧 Enquiry mail sent for ${enquiry.email}`);
      })
      .catch((err) => console.error('❌ Mail send failed:', err.message));

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received. Our team will contact you shortly.',
      id: enquiry._id,
    });
  } catch (err) {
    console.error('❌ Enquiry save failed:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong on our side. Please try again or call us.',
    });
  }
};

// GET /api/enquiry  (simple admin listing — protect this before going live)
exports.listEnquiries = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Number(req.query.limit) || 20);

    const [items, total] = await Promise.all([
      Enquiry.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Enquiry.countDocuments(),
    ]);

    res.json({ success: true, page, limit, total, items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
