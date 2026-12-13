import EnquiryForm from './EnquiryForm.jsx';
import { Leaf, ArrowRight, Phone } from './Icons.jsx';


export default function Hero() {
  return (
    <section className="hero" id="top">
      <span className="hero__blob hero__blob--1" />
      <span className="hero__blob hero__blob--2" />
      <Leaf className="hero__leaf hero__leaf--a" />
      <Leaf className="hero__leaf hero__leaf--b" />

      <div className="container hero__grid">
        <div className="reveal">
          <span className="badge">
            <i className="badge__dot" />
            Backed by science. Driven by responsibility.
          </span>

          <h1 className="hero__title">
            Your waste. Your responsibility. <em>Our planet.</em>
          </h1>

          <p className="hero__text">
            Green Recycle Mission transforms waste into valuable resources through scientific,
            sustainable and decentralised waste management — aerobic composting for homes,
            institutions and communities, and wastewater treatment that gives every drop a second
            life. Tell us your requirement and our technical team will get back to you.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#enquiry">
              Be a Climate Warrior <ArrowRight style={{ width: 17, height: 17 }} />
            </a>
            <a className="btn btn--ghost" href="tel:+919000000000">
              <Phone style={{ width: 17, height: 17 }} /> Talk to us
            </a>
          </div>
        </div>

        <div className="reveal" style={{ transitionDelay: '140ms' }}>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
