// src/components/booking/BookingWizard.jsx

import { useBooking }        from "../../hooks/useBooking.js";
import { BOOKING_STEPS }     from "../../constants/booking.js";
import { SuccessCheck }      from "../ui/primitives.jsx";
import { StepService,
         StepDateTime,
         StepPersonalData,
         StepConfirm }       from "./BookingSteps.jsx";

function StepIndicators({ steps, currentStep }) {
  return (
    <div className="turnera-steps">
      {steps.map((label,i) => {
        const isDone = i < currentStep, isActive = i === currentStep;
        return (
          <div key={label} className={`step-indicator${isActive?" active":""}${isDone?" done":""}`}>
            <div className="step-num">{isDone?"✓":i+1}</div>
            <div className="step-label">{label}</div>
          </div>
        );
      })}
    </div>
  );
}

function StepNavigation({ step, total, canProceed, onPrev, onNext, onConfirm }) {
  return (
    <div className="d-flex justify-content-between align-items-center mt-4 pt-3" style={{ borderTop:"1px solid var(--color-border)" }}>
      <button className="btn-outline-sc" style={{ visibility:step===0?"hidden":"visible" }} onClick={onPrev}>← Anterior</button>
      {step === total-1
        ? <button className="btn-primary-sc" onClick={onConfirm}>✓ Confirmar Turno</button>
        : <button className="btn-primary-sc" disabled={!canProceed} onClick={onNext}>Siguiente →</button>
      }
    </div>
  );
}

function BookingSuccess({ service, formattedDate, time, onWhatsApp, onEmail, onReset }) {
  return (
    <>
      <SuccessCheck/>
      <h3 className="section-title mb-2" style={{ fontSize:"2.5rem" }}>¡Turno Reservado!</h3>
      <p style={{ color:"var(--color-muted)" }}>{formattedDate} a las {time} hs — {service?.title}</p>
      <p style={{ fontSize:"0.9rem", color:"var(--color-muted)", maxWidth:420, margin:"0 auto 2rem" }}>
        Enviá la confirmación para que tengamos todos tus datos y podamos prepararnos para tu visita.
      </p>
      <div className="send-options" style={{ maxWidth:440, margin:"0 auto" }}>
        <button className="btn-wa" onClick={onWhatsApp}>📱 Confirmar por WhatsApp</button>
        <button className="btn-primary-sc" onClick={onEmail} style={{ background:"#0ea5e9", color:"#fff" }}>📧 Confirmar por E-mail</button>
      </div>
      <button className="btn-outline-sc mt-4" onClick={onReset}>Reservar otro turno</button>
    </>
  );
}

export function BookingWizard({ onToast }) {
  const bk = useBooking(onToast);

  if (bk.submitted) {
    return (
      <div className="turnera-container">
        <div className="turnera-body text-center py-5">
          <BookingSuccess service={bk.selectedService} formattedDate={bk.formattedDate}
            time={bk.booking.time} onWhatsApp={bk.handleSendWhatsApp}
            onEmail={bk.handleSendEmail} onReset={bk.reset}/>
        </div>
      </div>
    );
  }

  const stepComponents = [
    <StepService      selected={bk.booking.service} onSelect={(id)=>bk.updateField("service",id)}/>,
    <StepDateTime     selectedDate={bk.booking.date} selectedTime={bk.booking.time}
                      onDateSelect={(d)=>bk.updateField("date",d)} onTimeSelect={(t)=>bk.updateField("time",t)}/>,
    <StepPersonalData booking={bk.booking} onUpdate={bk.updateField}/>,
    <StepConfirm      booking={bk.booking} service={bk.selectedService} formattedDate={bk.formattedDate}/>,
  ];

  return (
    <div className="turnera-container">
      <StepIndicators steps={BOOKING_STEPS} currentStep={bk.step}/>
      <div className="turnera-body">
        {stepComponents[bk.step]}
        <StepNavigation step={bk.step} total={BOOKING_STEPS.length}
          canProceed={bk.canProceed} onPrev={bk.goPrev} onNext={bk.goNext} onConfirm={bk.handleConfirm}/>
      </div>
    </div>
  );
}