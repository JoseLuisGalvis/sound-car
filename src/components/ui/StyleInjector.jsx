// src/components/ui/StyleInjector.jsx

import { useEffect } from "react";
import { GLOBAL_CSS } from "../../styles/globalStyles.js";

export function StyleInjector() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
  return null;
}

export function Toast({ msg, onClose }) {
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(onClose, 3800);
    return () => clearTimeout(t);
  }, [msg, onClose]);
  if (!msg) return null;
  return (
    <div className="sc-toast" role="alert" aria-live="polite">
      <div className="sc-toast-title">{msg.title}</div>
      <div className="sc-toast-msg">{msg.body}</div>
    </div>
  );
}