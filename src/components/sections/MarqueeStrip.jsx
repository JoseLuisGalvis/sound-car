// src/components/sections/MarqueeStrip.jsx

const MARQUEE_ITEMS = Object.freeze([
  "Pantallas Multimedia","Audio Alpine & JBL","Alarmas Inteligentes",
  "Android Auto","Apple CarPlay","Cámaras de Reversa","Cerrajería Automotor","LED & Accesorios",
]);

export function MarqueeStrip() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="sc-marquee" aria-hidden="true">
      <div className="sc-marquee-inner">
        {doubled.map((item,i) => (
          <span key={i} className="sc-marquee-item">{item}<span className="sc-marquee-dot"/></span>
        ))}
      </div>
    </div>
  );
}
