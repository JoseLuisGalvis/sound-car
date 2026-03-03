// src/utils/dateUtils.js

export const formatDateES = (date) =>
  date ? date.toLocaleDateString("es-AR", { weekday:"long", day:"numeric", month:"long" }) : "";

export const generateCalendarDays = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const year        = today.getFullYear();
  const month       = today.getMonth();
  const startDow    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const padding     = Array.from({ length: startDow }, () => null);
  const days        = Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1));
  return { days: [...padding, ...days], today };
};

export const isDayDisabled = (day, today) => day < today || day.getDay() === 0;

