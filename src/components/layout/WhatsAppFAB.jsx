// src/components/layout/WhatsAppFAB.jsx

import { BRAND } from "../../constants/brand.js";

export function WhatsAppFAB() {
  return (
    <a href={`${BRAND.whatsappBase}?text=Hola%20SoundCar!`} target="_blank" rel="noreferrer"
      style={{ position:"fixed", bottom:"1.75rem", left:"1.75rem", zIndex:990, width:52, height:52, borderRadius:"50%", background:"#25D366", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.5rem", boxShadow:"0 4px 20px rgba(37,211,102,0.4)", textDecoration:"none", transition:"transform 0.2s ease" }}
      onMouseEnter={(e)=>(e.currentTarget.style.transform="scale(1.1)")}
      onMouseLeave={(e)=>(e.currentTarget.style.transform="scale(1)")}
      aria-label="Abrir WhatsApp">📱</a>
  );
}