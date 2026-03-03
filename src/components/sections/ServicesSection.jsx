// src/components/sections/ServicesSection.jsx

import { SERVICES }      from "../../constants/services.js";
import { SectionHeader } from "../ui/primitives.jsx";
import servicesBg        from "../../assets/services.jpeg";

function ServiceCard({ service }) {
  const { icon, title, desc, price, duration } = service;
  return (
    <div className="service-card">
      <span className="service-icon">{icon}</span>
      <div className="service-title">{title}</div>
      <div className="service-desc">{desc}</div>
      <div className="service-meta">
        <span className="service-price">{price}</span>
        <span className="service-duration">⏱ {duration}</span>
      </div>
    </div>
  );
}

export function ServicesSection({ onBookClick }) {
  return (
    <section
      className="sc-section services-bg"
      id="servicios"
      style={{
        backgroundImage: `url(${servicesBg})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",   /* parallax */
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      {/* Overlay semitransparente */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "rgba(10,10,10,0.65)",
        zIndex: 0,
      }}/>

      <div className="container" style={{ position:"relative", zIndex:1 }}>
        <div className="row mb-5">
          <div className="col-lg-6" data-aos="fade-right">
            <SectionHeader label="// 01 — Servicios" title={<>Lo que hacemos<br/>mejor que nadie</>}/>
          </div>
          <div className="col-lg-6 d-flex align-items-end" data-aos="fade-left">
            <p className="section-sub">Cada instalación es única. Trabajamos con las mejores marcas y garantizamos el trabajo por escrito.</p>
          </div>
        </div>
        <div className="row g-3">
          {SERVICES.map((svc,i) => (
            <div key={svc.id} className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={i*60}>
              <ServiceCard service={svc}/>
            </div>
          ))}
        </div>
        <div className="text-center mt-5" data-aos="fade-up">
          <button className="btn-primary-sc" onClick={onBookClick}>Reservar mi turno ahora</button>
        </div>
      </div>
    </section>
  );
}