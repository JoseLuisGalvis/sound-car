// src/components/booking/BookingSteps.jsx

import { SERVICES }          from "../../constants/services.js";
import { TIME_SLOTS,
         UNAVAILABLE_SLOTS,
         DOW_LABELS }        from "../../constants/booking.js";
import { generateCalendarDays,
         isDayDisabled,
         formatDateES }      from "../../utils/dateUtils.js";
import { Field }             from "../ui/primitives.jsx";

export function StepService({ selected, onSelect }) {
  return (
    <>
      <h3 className="turnera-step-title">¿Qué necesitás?</h3>
      <p className="turnera-step-sub">Seleccioná el servicio para tu vehículo</p>
      <div className="service-select-grid">
        {SERVICES.map((svc) => (
          <button key={svc.id} className={`service-option${selected===svc.id?" selected":""}`}
            onClick={() => onSelect(svc.id)} aria-pressed={selected===svc.id}>
            <span className="service-option-icon">{svc.icon}</span>
            <div>
              <div className="service-option-name">{svc.title}</div>
              <div className="service-option-price">{svc.price} · {svc.duration}</div>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}

export function StepDateTime({ selectedDate, selectedTime, onDateSelect, onTimeSelect }) {
  const { days, today } = generateCalendarDays();
  return (
    <>
      <h3 className="turnera-step-title">Elegí tu fecha</h3>
      <p className="turnera-step-sub">Lunes a sábados — 9:00 a 18:00 hs</p>
      <div className="date-grid mb-4">
        {DOW_LABELS.map((d) => <div key={d} className="date-day-header">{d}</div>)}
        {days.map((day,i) => {
          if (!day) return <div key={`p${i}`}/>;
          const disabled   = isDayDisabled(day, today);
          const isSelected = selectedDate?.toDateString() === day.toDateString();
          return (
            <button key={day.toDateString()} className={`date-cell${isSelected?" selected":""}`}
              disabled={disabled} onClick={() => { onDateSelect(day); onTimeSelect(null); }}
              aria-pressed={isSelected}>
              {day.getDate()}
            </button>
          );
        })}
      </div>
      {selectedDate && (
        <>
          <p className="turnera-step-sub mb-3">Horarios disponibles — {formatDateES(selectedDate)}</p>
          <div className="time-grid">
            {TIME_SLOTS.map((slot) => {
              const unavail = UNAVAILABLE_SLOTS.has(slot);
              return (
                <button key={slot} className={`time-slot${unavail?" unavailable":""}${selectedTime===slot?" selected":""}`}
                  disabled={unavail} onClick={() => onTimeSelect(slot)} aria-pressed={selectedTime===slot}>
                  {slot}
                </button>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

export function StepPersonalData({ booking, onUpdate }) {
  return (
    <>
      <h3 className="turnera-step-title">Tus datos</h3>
      <p className="turnera-step-sub">Necesitamos tu info para confirmar el turno</p>
      <div className="row g-3">
        <div className="col-sm-6"><Field label="Nombre completo"             placeholder="Juan García"          value={booking.name}  onChange={(v)=>onUpdate("name",v)}  required/></div>
        <div className="col-sm-6"><Field label="Teléfono / WhatsApp"         placeholder="+54 9 11 xxxx xxxx"   value={booking.phone} onChange={(v)=>onUpdate("phone",v)} required/></div>
        <div className="col-sm-6"><Field label="E-mail" type="email"         placeholder="tu@email.com"         value={booking.email} onChange={(v)=>onUpdate("email",v)} required/></div>
        <div className="col-sm-6"><Field label="Vehículo (marca/modelo/año)" placeholder="VW Polo 2022"         value={booking.car}   onChange={(v)=>onUpdate("car",v)}/></div>
        <div className="col-12">  <Field label="Notas adicionales"           placeholder="Contanos qué tenés en mente..." value={booking.notes} onChange={(v)=>onUpdate("notes",v)} multiline/></div>
      </div>
    </>
  );
}

export function StepConfirm({ booking, service, formattedDate }) {
  const details = [
    { label:"Servicio",  val:service?.title },
    { label:"Fecha",     val:formattedDate },
    { label:"Horario",   val:`${booking.time} hs` },
    { label:"Cliente",   val:booking.name },
    { label:"Teléfono",  val:booking.phone },
    { label:"E-mail",    val:booking.email },
    { label:"Vehículo",  val:booking.car||"No especificado" },
  ];
  return (
    <>
      <h3 className="turnera-step-title">Revisá tu turno</h3>
      <p className="turnera-step-sub">Verificá los datos antes de confirmar</p>
      <div className="confirmation-box">
        {details.map(({ label,val }) => (
          <div key={label} className="confirmation-detail">
            <span className="confirmation-detail-label">{label}</span>
            <span className="confirmation-detail-val">{val}</span>
          </div>
        ))}
      </div>
      <p style={{ fontSize:"0.8rem", color:"var(--color-muted)", marginBottom:"1.5rem" }}>
        Al confirmar, podrás enviar una notificación por WhatsApp o e-mail con todos los datos de tu turno.
      </p>
    </>
  );
}