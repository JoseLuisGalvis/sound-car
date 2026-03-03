// src/hooks/useBooking.js

import { useState, useCallback } from "react";
import { SERVICES }        from "../constants/services.js";
import { INITIAL_BOOKING } from "../constants/booking.js";
import { BRAND }           from "../constants/brand.js";
import { formatDateES }    from "../utils/dateUtils.js";
import { buildWhatsAppMessage, buildEmailHref, isStepValid } from "../utils/messageBuilders.js";

export const useBooking = (onToast) => {
  const [step,      setStep]      = useState(0);
  const [booking,   setBooking]   = useState({ ...INITIAL_BOOKING });
  const [submitted, setSubmitted] = useState(false);

  const updateField = useCallback((key, value) =>
    setBooking((prev) => ({ ...prev, [key]: value })), []);

  const goNext = useCallback(() => setStep((s) => s + 1), []);
  const goPrev = useCallback(() => setStep((s) => s - 1), []);

  const canProceed      = isStepValid(step, booking);
  const selectedService = SERVICES.find((s) => s.id === booking.service) ?? null;

  const handleConfirm = useCallback(() => {
    setSubmitted(true);
    onToast({ title:"¡Turno reservado!", body:"Enviá la confirmación por WhatsApp o e-mail." });
  }, [onToast]);

  const handleSendWhatsApp = useCallback(() => {
    const msg = buildWhatsAppMessage({ booking, service:selectedService, address:BRAND.address, formatDate:formatDateES });
    window.open(`${BRAND.whatsappBase}?text=${msg}`, "_blank");
    onToast({ title:"WhatsApp abierto", body:"Confirmación lista para enviar." });
  }, [booking, selectedService, onToast]);

  const handleSendEmail = useCallback(() => {
    window.location.href = buildEmailHref({ booking, service:selectedService, address:BRAND.address, businessEmail:BRAND.email, formatDate:formatDateES });
    onToast({ title:"Cliente de correo abierto", body:"Confirmación lista para enviar." });
  }, [booking, selectedService, onToast]);

  const reset = useCallback(() => {
    setStep(0); setSubmitted(false); setBooking({ ...INITIAL_BOOKING });
  }, []);

  return {
    step, booking, submitted, canProceed, selectedService,
    updateField, goNext, goPrev,
    handleConfirm, handleSendWhatsApp, handleSendEmail,
    reset, formattedDate: formatDateES(booking.date)
  };
};

export const useContactForm = (onToast) => {
  const INIT = { name:"", email:"", phone:"", message:"" };
  const [form,    setForm]    = useState(INIT);
  const [sending, setSending] = useState(false);
  const [sent,    setSent]    = useState(false);

  const setField = useCallback((key) => (value) =>
    setForm((prev) => ({ ...prev, [key]: value })), []);

  const isValid = form.name.trim() && form.email.includes("@") && form.message.trim().length > 10;

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!isValid) return;
    setSending(true);
    setTimeout(() => {
      setSending(false); setSent(true);
      onToast({ title:"Mensaje enviado", body:"Te respondemos en menos de 2 horas." });
    }, 1200);
  }, [isValid, onToast]);

  const reset = useCallback(() => setSent(false), []);

  return { form, setField, sending, sent, isValid, handleSubmit, reset };
};