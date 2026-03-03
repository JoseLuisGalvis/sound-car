// src/utils/messageBuilders.js

export const buildWhatsAppMessage = ({ booking, service, address, formatDate }) =>
  encodeURIComponent([
    `✅ *Confirmación de Turno — SoundCar*`, ``,
    `🔧 Servicio: ${service?.title}`,
    `📅 Fecha: ${formatDate(booking.date)}`,
    `⏰ Horario: ${booking.time} hs`,
    `👤 Cliente: ${booking.name}`,
    `🚗 Vehículo: ${booking.car || "No especificado"}`, ``,
    `Te esperamos en ${address}.`,
    `¿Alguna consulta? Respondé este mensaje. 🙌`,
  ].join("\n"));

export const buildEmailHref = ({ booking, service, address, businessEmail, formatDate }) => {
  const subject = encodeURIComponent("✅ Tu turno en SoundCar está confirmado");
  const body    = encodeURIComponent([
    `Hola ${booking.name},`, ``, `Tu turno ha sido confirmado:`, ``,
    `Servicio: ${service?.title}`,
    `Fecha: ${formatDate(booking.date)}`,
    `Horario: ${booking.time} hs`,
    `Vehículo: ${booking.car || "No especificado"}`, ``,
    `Dirección: ${address}`, ``,
    `Si necesitás reprogramar, escribinos al ${businessEmail} o por WhatsApp.`, ``,
    `¡Hasta pronto!`, `Equipo SoundCar`,
  ].join("\n"));
  return `mailto:${booking.email}?subject=${subject}&body=${body}`;
};

export const isStepValid = (step, booking) => {
  const validators = [
    () => Boolean(booking.service),
    () => Boolean(booking.date) && Boolean(booking.time),
    () => booking.name.trim().length > 2 && booking.phone.trim().length > 6 && booking.email.includes("@"),
    () => true,
  ];
  return validators[step]?.() ?? false;
};

