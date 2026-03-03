// src/components/sections/TestimonialsSection.jsx

import { TESTIMONIALS }  from "../../constants/testimonials.js";
import { SectionHeader } from "../ui/primitives.jsx";
import testimonialsBg   from "../../assets/testimonials.jpg";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="sc-section testimonials-bg"
      style={{
        backgroundImage:      `url(${testimonialsBg})`,
        backgroundSize:       "cover",
        backgroundAttachment: "fixed",
        backgroundPosition:   "center",
        backgroundRepeat:     "no-repeat",
        position:             "relative",
      }}
    >
      {/* Overlay */}
      <div style={{
        position: "absolute",
        inset:    0,
        background: "rgba(10,10,10,0.58)",
        zIndex:   0,
      }}/>

      <div className="container min-vh-100 d-flex  align-items-center" style={{ position:"relative", zIndex:1 }}>
        <div className="text-center mb-5" data-aos="fade-up">
          <SectionHeader label="// 04 — Clientes" title="Lo que dicen nuestros clientes" centered/>
        </div>
        <div className="row g-4">
          {TESTIMONIALS.map((t,i) => (
            <div key={t.id} className="col-md-4" data-aos="fade-up" data-aos-delay={i*100}>
              <article className="testimonial-card">
                <div className="testimonial-stars">{"★".repeat(t.stars)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">{t.name}</div>
                <div className="testimonial-car">{t.car}</div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}