// src/components/ui/primitives.jsx

export function Field({ label, type="text", placeholder, value, onChange, required=false, multiline=false }) {
  const props = { className:`sc-input${multiline?" sc-textarea":""}`, placeholder, value, onChange:(e)=>onChange(e.target.value), required };
  return (
    <div className="sc-field">
      <label className="sc-label">{label}{required && " *"}</label>
      {multiline ? <textarea {...props}/> : <input {...props} type={type}/>}
    </div>
  );
}

export function InfoItem({ icon, label, value }) {
  return (
    <div className="contact-info-item">
      <div className="contact-info-icon">{icon}</div>
      <div>
        <div className="contact-info-label">{label}</div>
        <div className="contact-info-val">{value}</div>
      </div>
    </div>
  );
}

export function SectionHeader({ label, title, subtitle, centered=false }) {
  return (
    <div className={centered?"text-center":""}>
      <span className="section-label">{label}</span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-sub" style={centered?{margin:"0 auto"}:{}}>{subtitle}</p>}
    </div>
  );
}

export function SuccessCheck() {
  return <div className="success-check" role="img" aria-label="Éxito">✓</div>;
}