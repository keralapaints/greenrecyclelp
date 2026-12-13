import { Home, Building, Factory, Droplet } from './Icons.jsx';

const CARDS = [
  {
    icon: Home,
    title: 'Home Composting',
    text: 'Transform everyday kitchen waste into valuable compost with the ventilated BioClean BioBin and our coir pith-based composting inoculum.',
  },
  {
    icon: Building,
    title: 'Institutional Composting',
    text: 'Customised, decentralised systems for apartments, hotels, hospitals, restaurants, resorts and commercial establishments.',
  },
  {
    icon: Factory,
    title: 'Large-Scale Composting',
    text: 'Scalable organic waste processing for municipalities, corporations, markets, industries and large waste-generating communities.',
  },
  {
    icon: Droplet,
    title: 'STP & Wastewater Treatment',
    text: 'Customised sewage treatment, septage management and wastewater recycling designed to recover water for suitable reuse.',
  },
];

export default function Highlights() {
  return (
    <section className="highlights" id="about">
      <div className="container">
        <div className="section__head reveal">
          <p className="section__eyebrow">Our Technology</p>
          <h2 className="section__title">Inspired by nature. Engineered by science.</h2>
          <p className="section__text">
            Backed by decades of research, our technologies are designed for different environments,
            waste characteristics and processing capacities.
          </p>
        </div>

        <div className="cards">
          {CARDS.map(({ icon: Icon, title, text }, i) => (
            <article
              className="card reveal"
              key={title}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="card__icon">
                <Icon />
              </div>
              <h3 className="card__title">{title}</h3>
              <p className="card__text">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
