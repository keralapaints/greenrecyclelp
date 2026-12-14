import { Phone, Mail, Pin, Clock, Facebook, Instagram, WhatsApp } from './Icons.jsx';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div className="reveal">
            <img className="footer__logo" src="/logo.webp" alt="Green Recycle Mission" />
            <p className="footer__about">
              An environmental initiative transforming waste into valuable resources through
              scientific, sustainable and decentralised waste management. Technology by Omega Ecotech,
              implementation by Bodhamudra Traders.
            </p>
            <div className="socials">
              <a href="#" aria-label="Facebook"><Facebook /></a>
              <a href="#" aria-label="Instagram"><Instagram /></a>
              <a href="https://wa.me/919000000000" aria-label="WhatsApp"><WhatsApp /></a>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: '90ms' }}>
            <h4 className="footer__heading">Our solutions</h4>
            <ul className="footer__list">
              <li>Home composting (BioClean)</li>
              <li>Institutional composting</li>
              <li>Large-scale &amp; municipal composting</li>
              <li>STP &amp; wastewater treatment</li>
              <li>Septage management</li>
            </ul>
          </div>

          <div className="reveal" style={{ transitionDelay: '180ms' }}>
            <h4 className="footer__heading">Reach us</h4>
            <div className="footer__contact">
              <div className="fc">
                <span className="fc__icon"><Phone /></span>
                <span><a href="tel:+918301805187">+91 8301805187</a></span>
              </div>
              <div className="fc">
                <span className="fc__icon"><Mail /></span>
                <span><a href="mailto:greenrecyclemission@gmail.com">greenrecyclemission@gmail.com</a></span>
              </div>
              <div className="fc">
                <span className="fc__icon"><Pin /></span>
                <span>Green Recycle Mission,<br />Kerala, India</span>
              </div>
              <div className="fc">
                <span className="fc__icon"><Clock /></span>
                <span>Mon – Sat, 9:00 AM – 6:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} Green Recycle Mission. All rights reserved.</p>
          <p><a href="#enquiry">Send an enquiry</a> · <a href="#top">Back to top</a></p>
        </div>
      </div>
    </footer>
  );
}
 