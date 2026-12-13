import { useState } from 'react';
import { ArrowRight } from './Icons.jsx';

const API_BASE = import.meta.env.VITE_API_BASE || '';

const SERVICES = [
  'Home Composting (BioClean)',
  'Institutional Composting',
  'Large-Scale / Municipal Composting',
  'STP & Wastewater Treatment',
  'Septage Management',
  'Business Opportunity',
  'Other',
];

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  city: '',
  service: 'Home Composting (BioClean)',
  message: '',
  company: '', // honeypot — must stay empty
};

export default function EnquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverMsg, setServerMsg] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'Enter a valid email address';
    if (!/^[0-9+\-\s()]{7,20}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerMsg('');
    if (!validate()) return;

    setStatus('loading');
    try {
      const res = await fetch(`${API_BASE}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        if (Array.isArray(data.errors)) {
          const fieldErrors = {};
          data.errors.forEach((er) => { fieldErrors[er.field] = er.msg; });
          setErrors(fieldErrors);
        }
        setStatus('error');
        setServerMsg(data.message || 'Could not send your enquiry. Please try again.');
        return;
      }

      setStatus('success');
      setForm(EMPTY);
    } catch (err) {
      setStatus('error');
      setServerMsg('Network error — please check your connection and try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="formcard" id="enquiry">
        <div className="success">
          <div className="success__ring">
            <svg viewBox="0 0 24 24" fill="none" stroke="#2D6A3F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12.5l5.2 5.2L20 7" />
            </svg>
          </div>
          <h3 className="success__title">Enquiry received</h3>
          <p className="success__text">
            Thank you for reaching out. Our team has your details and will call you back shortly.
            A confirmation has been sent to your email.
          </p>
          <button className="btn btn--ghost success__btn" onClick={() => setStatus('idle')}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="formcard" id="enquiry">
      <div className="formcard__head">
        <h2 className="formcard__title">Send us an enquiry</h2>
        <p className="formcard__sub">
          Share your requirement and our technical team will get back to you.
        </p>
      </div>

      {status === 'error' && serverMsg && (
        <div className="alert alert--error" role="alert">{serverMsg}</div>
      )}

      <form onSubmit={onSubmit} noValidate>
        <div className="form__row">
          <div className={`field${errors.name ? ' field--error' : ''}`}>
            <label className="field__label" htmlFor="name">Full name <span>*</span></label>
            <input
              className="input" id="name" name="name" type="text"
              placeholder="Your name" value={form.name} onChange={onChange}
              autoComplete="name"
            />
            {errors.name && <p className="field__error">{errors.name}</p>}
          </div>

          <div className={`field${errors.phone ? ' field--error' : ''}`}>
            <label className="field__label" htmlFor="phone">Phone <span>*</span></label>
            <input
              className="input" id="phone" name="phone" type="tel"
              placeholder="+91 00000 00000" value={form.phone} onChange={onChange}
              autoComplete="tel"
            />
            {errors.phone && <p className="field__error">{errors.phone}</p>}
          </div>
        </div>

        <div className="form__row">
          <div className={`field${errors.email ? ' field--error' : ''}`}>
            <label className="field__label" htmlFor="email">Email <span>*</span></label>
            <input
              className="input" id="email" name="email" type="email"
              placeholder="you@example.com" value={form.email} onChange={onChange}
              autoComplete="email"
            />
            {errors.email && <p className="field__error">{errors.email}</p>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="city">City / Area</label>
            <input
              className="input" id="city" name="city" type="text"
              placeholder="e.g. Kochi" value={form.city} onChange={onChange}
              autoComplete="address-level2"
            />
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="service">What are you looking for?</label>
          <select className="select" id="service" name="service" value={form.service} onChange={onChange}>
            {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="message">Message</label>
          <textarea
            className="textarea" id="message" name="message" rows="4"
            placeholder="Tell us about your site, daily waste quantity or the solution you need."
            value={form.message} onChange={onChange}
          />
        </div>

        {/* Honeypot — hidden from humans, bots fill it in */}
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" tabIndex="-1" autoComplete="off"
            value={form.company} onChange={onChange} />
        </div>

        <button className="btn btn--primary form__submit" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? (<><span className="spinner" /> Sending…</>) : (<>Submit Enquiry <ArrowRight style={{ width: 17, height: 17 }} /></>)}
        </button>

        <p className="form__note">We respect your privacy — your details are never shared.</p>
      </form>
    </div>
  );
}
