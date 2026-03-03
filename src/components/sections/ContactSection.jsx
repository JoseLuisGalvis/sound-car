// src/components/sections/ContactSection.jsx

import { BRAND }                          from "../../constants/brand.js";
import { useContactForm }                 from "../../hooks/useBooking.js";
import { SectionHeader, InfoItem,
         Field, SuccessCheck }            from "../ui/primitives.jsx";

const CONTACT_INFO = Object.freeze([
  { icon:"📍", label:"Dirección",  value: BRAND.address },
  { icon:"🕐", label:"Horario",    value: BRAND.hours   },
  { icon:"📱", label:"WhatsApp",   value: "+54 9 11 2345-6789" },
  { icon:"📧", label:"E-mail",     value: BRAND.email   },
  { icon:"📸", label:"Instagram",  value: BRAND.instagram },
]);

export function ContactSection({ onToast }) {
  const { form, setField, sending, sent, isValid, handleSubmit, reset } = useContactForm(onToast);
  return (
    <section className="sc-section contact-bg" id="contacto">
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-6" data-aos="fade-right">
            <SectionHeader label="// 05 — Contacto" title="Hablemos" subtitle="Respondemos en menos de 2 horas en horario de atención."/>
          </div>
        </div>
        <div className="row g-4 align-items-start">
          <div className="col-lg-4" data-aos="fade-right">
            <div className="contact-info-card">
              {CONTACT_INFO.map((item) => <InfoItem key={item.label} {...item}/>)}
              <a href={`${BRAND.whatsappBase}?text=Hola,%20me%20gustaría%20consultar`} target="_blank" rel="noreferrer"
                className="btn-wa mt-4 w-100 justify-content-center" style={{ display:"flex" }}>
                📱 Chat en WhatsApp
              </a>
            </div>
          </div>
          <div className="col-lg-8" data-aos="fade-left">
            <div className="contact-form-card">
              {sent ? (
                <div className="text-center py-4">
                  <SuccessCheck/>
                  <h4 className="section-title" style={{ fontSize:"2rem" }}>¡Mensaje recibido!</h4>
                  <p style={{ color:"var(--color-muted)" }}>Te contactamos en breve. Mientras tanto, podés escribirnos por WhatsApp.</p>
                  <button className="btn-outline-sc mt-3" onClick={reset}>Enviar otro mensaje</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h4 className="turnera-step-title mb-1">Formulario de Contacto</h4>
                  <p className="turnera-step-sub">Dejanos tu consulta y te respondemos rápido</p>
                  <div className="row g-3">
                    <div className="col-sm-6"><Field label="Nombre"   placeholder="Tu nombre"             value={form.name}    onChange={setField("name")}    required/></div>
                    <div className="col-sm-6"><Field label="E-mail"   placeholder="tu@email.com"           value={form.email}   onChange={setField("email")}   required type="email"/></div>
                    <div className="col-12">  <Field label="Teléfono" placeholder="+54 9 11 xxxx xxxx"    value={form.phone}   onChange={setField("phone")}/></div>
                    <div className="col-12">  <Field label="Mensaje"  placeholder="Contanos en qué te podemos ayudar..." value={form.message} onChange={setField("message")} required multiline/></div>
                    <div className="col-12">
                      <button type="submit" className="btn-primary-sc" disabled={!isValid||sending}>
                        {sending?"Enviando...":"Enviar mensaje ↗"}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}