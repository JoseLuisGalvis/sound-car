// src/components/sections/TurneraSection.jsx

import { SectionHeader }  from "../ui/primitives.jsx";
import { BookingWizard }  from "../booking/BookingWizard.jsx";

export function TurneraSection({ onToast }) {
  return (
    <section className="sc-section turnera-bg" id="turnos">
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-7" data-aos="fade-right">
            <SectionHeader label="// 02 — Turnos Online"
              title={<>Reservá tu turno<br/>en 2 minutos</>}
              subtitle="Sin llamadas, sin esperas. Elegí el servicio, la fecha y recibí confirmación por WhatsApp o e-mail."/>
          </div>
        </div>
        <div data-aos="fade-up"><BookingWizard onToast={onToast}/></div>
      </div>
    </section>
  );
}