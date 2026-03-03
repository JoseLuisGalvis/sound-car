// src/constants/booking.js

export const TIME_SLOTS = Object.freeze([
  "09:00","09:30","10:00","10:30","11:00","11:30",
  "12:00","14:00","14:30","15:00","15:30","16:00","16:30","17:00",
]);

export const UNAVAILABLE_SLOTS = new Set(["10:00","11:00","14:30","16:00"]);

export const BOOKING_STEPS = Object.freeze(["Servicio","Fecha y Hora","Tus Datos","Confirmación"]);

export const INITIAL_BOOKING = Object.freeze({
  service:null, date:null, time:null, name:"", phone:"", email:"", car:"", notes:""
});

export const DOW_LABELS = Object.freeze(["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"]);