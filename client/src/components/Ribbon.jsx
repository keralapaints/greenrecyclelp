const ITEMS = [
  'Home Composting',
  'Institutional Composting',
  'Large-Scale Composting',
  'STP & Wastewater Treatment',
  'Septage Management',
  'BioClean & Inoculum',
];

export default function Ribbon() {
  const line = (
    <span>
      {ITEMS.map((item) => (
        <span key={item} style={{ display: 'inline-flex', alignItems: 'center', gap: '54px' }}>
          {item}
          <i className="ribbon__dot" />
        </span>
      ))}
    </span>
  );

  return (
    <section className="ribbon" aria-hidden="true">
      <div className="ribbon__track">
        {line}
        {line}
      </div>
    </section>
  );
}
