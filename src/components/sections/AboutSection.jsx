// src/components/sections/AboutSection.jsx

import React                  from "react";
import { ABOUT_STATS }        from "../../constants/brand.js";
import { ABOUT_FEATURES }     from "../../constants/testimonials.js";
import { SectionHeader }      from "../ui/primitives.jsx";
import aboutBg                from "../../assets/about.jpeg";

export function AboutSection() {
  return (
    <section
      className="sc-section services-bg"
      id="nosotros"
      style={{
        borderTop: "1px solid var(--color-border)",
        backgroundImage: `url(${aboutBg})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",   /* parallax */
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      {/* Overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "rgba(10,10,10,0.48)",
        zIndex: 0,
      }}/>

      <div className="container min-vh-100 d-flex  align-items-center" style={{ position:"relative", zIndex:1 }}>
        <div className="row align-items-center g-5">

          <div className="col-lg-5" data-aos="fade-right">
            <SectionHeader label="// 03 — Nosotros" title="8 años instalando pasión"/>
            <p style={{ color:"var(--color-muted)", lineHeight:1.8, marginBottom:"1.5rem" }}>
              Somos un equipo de especialistas en car audio y multimedia con más de 2.400 instalaciones exitosas en el GBA y CABA.
            </p>
            <p style={{ color:"var(--color-muted)", lineHeight:1.8 }}>
              Trabajamos con Alpine, JBL, Pioneer, Kenwood y más. Cada trabajo lleva garantía escrita y seguimiento post-instalación.
            </p>
            <div className="d-flex gap-3 mt-4">
              {ABOUT_STATS.map((stat, i) => (
                <React.Fragment key={stat.label}>
                  {i > 0 && <div style={{ width:1, background:"var(--color-border)" }}/>}
                  <div>
                    <div style={{ fontFamily:"var(--font-display)", fontSize:"2.5rem", color:"var(--color-accent)", lineHeight:1 }}>
                      {stat.num}
                    </div>
                    <div style={{ fontSize:"0.75rem", color:"var(--color-muted)", textTransform:"uppercase", letterSpacing:"0.08em" }}>
                      {stat.label}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="col-lg-7" data-aos="fade-left">
            <div className="row g-3">
              {ABOUT_FEATURES.map((f, i) => (
                <div key={f.title} className="col-sm-6" data-aos="fade-up" data-aos-delay={i * 80}>
                  <div className="service-card">
                    <span className="service-icon" style={{ fontSize:"1.5rem", marginBottom:"0.75rem" }}>
                      {f.icon}
                    </span>
                    <div className="service-title" style={{ fontSize:"0.95rem" }}>{f.title}</div>
                    <div className="service-desc"  style={{ fontSize:"0.82rem", marginBottom:0 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}