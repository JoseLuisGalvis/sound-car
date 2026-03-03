// src/components/sections/HeroSection.jsx

import { BRAND, STATS } from "../../constants/brand.js";
import heroBg from "../../assets/hero.jpeg";

const RING_DOTS = Array.from({ length:8 }, (_,i) => i);

export function HeroSection({ onBookClick }) {
  return (
    <section
      className="sc-hero"
      id="hero"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay oscuro para legibilidad */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.42)",
        zIndex: 0,
      }}/>

      <div className="hero-grid-bg"/>
      <div className="hero-accent-line" style={{ top:"35%" }}/>
      <div className="hero-accent-line" style={{ top:"70%" }}/>

      {/* Contenido elevado sobre el overlay */}
      <div className="container" style={{ position:"relative", zIndex:1 }}>
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="hero-badge" data-aos="fade-down"><span>●</span> ABIERTO HOY — 9:00 A 18:00</div>
            <h1 className="hero-title" data-aos="fade-up">Audio<em>Extremo</em>para tu auto</h1>
            <p className="hero-desc" data-aos="fade-up" data-aos-delay="100">
              Instalamos pantallas, equipos de audio, alarmas y sistemas de seguridad con la precisión que tu vehículo merece.
            </p>
            <div className="d-flex flex-wrap gap-3" data-aos="fade-up" data-aos-delay="200">
              <button className="btn-primary-sc" onClick={onBookClick}>Reservar Turno ↗</button>
              <a className="btn-outline-sc" href={`${BRAND.whatsappBase}?text=Hola,%20quiero%20consultar`} target="_blank" rel="noreferrer">
                Consultar por WhatsApp
              </a>
            </div>
            <div className="hero-stats" data-aos="fade-up" data-aos-delay="300">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="hero-stat-num">{s.num}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6 hero-visual" data-aos="fade-left" data-aos-delay="150">
            <div className="hero-ring">
              <div className="hero-ring-dots">
                {RING_DOTS.map((i) => {
                  const rad = ((i/RING_DOTS.length)*360 * Math.PI)/180;
                  return <div key={i} className="hero-ring-dot" style={{ left:`${Math.cos(rad)*50+50}%`, top:`${Math.sin(rad)*50+50}%`, transform:"translate(-50%,-50%)" }}/>;
                })}
              </div>
              <div className="hero-ring-inner">🔊</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}