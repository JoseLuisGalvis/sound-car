// src/components/layout/Footer.jsx

import { BRAND }    from "../../constants/brand.js";
import { SERVICES } from "../../constants/services.js";

export function Footer() {
  const ColTitle = ({ children }) => (
    <div style={{ fontSize:"0.7rem", textTransform:"uppercase", letterSpacing:"0.1em", color:"var(--color-muted)", marginBottom:"0.75rem", fontFamily:"var(--font-mono)" }}>
      {children}
    </div>
  );
  return (
    <footer className="sc-footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="footer-logo">Sound<span>Car</span></div>
            <div className="footer-tagline">{BRAND.tagline}</div>
          </div>
          <div className="col-6 col-lg-2 mb-4">
            <ColTitle>Servicios</ColTitle>
            {SERVICES.slice(0,4).map((s) => (
              <div key={s.id} style={{ fontSize:"0.85rem", color:"var(--color-muted)", marginBottom:"6px" }}>{s.title}</div>
            ))}
          </div>
          <div className="col-6 col-lg-3 mb-4">
            <ColTitle>Contacto</ColTitle>
            {[BRAND.address, BRAND.hours, BRAND.email].map((item) => (
              <div key={item} style={{ fontSize:"0.85rem", color:"var(--color-muted)", marginBottom:"6px" }}>{item}</div>
            ))}
          </div>
          <div className="col-lg-3 mb-4">
            <ColTitle>Acción rápida</ColTitle>
            <a href={`${BRAND.whatsappBase}?text=Hola%20SoundCar!`} target="_blank" rel="noreferrer"
              className="btn-wa" style={{ width:"100%", justifyContent:"center", display:"flex" }}>
              📱 WhatsApp directo
            </a>
          </div>
        </div>
        <hr className="footer-divider"/>
        <div className="d-flex flex-wrap justify-content-between gap-2">
          <div className="footer-copy">© {new Date().getFullYear()} SoundCar — Todos los derechos reservados</div>
          <div className="footer-copy">Clean Architecture · SOLID · DRY ★</div>
        </div>
      </div>
    </footer>
  );
}