// src/components/layout/Navbar.jsx

import { useState } from "react";
import { useScrolled } from "../../hooks/useScrolled.js";

const NAV_LINKS = Object.freeze([
    { href:"#hero", label:"Inicio", id:"hero" },
  { href:"#servicios", label:"Servicios", id:"servicios" },
  { href:"#turnos",    label:"Turnos",    id:"turnos"    },
  { href:"#nosotros",  label:"Nosotros",  id:"nosotros"  },
    { href:"#testimonials", label:"Testimonios", id:"testimonials" },
  { href:"#contacto",  label:"Contacto",  id:"contacto"  },
]);


const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });

function HamburgerButton({ open, onClick }) {
  return (
    <button className="hamburger" onClick={onClick} aria-label={open?"Cerrar menú":"Abrir menú"} aria-expanded={open}>
      <span style={open?{transform:"rotate(45deg) translate(5px,5px)"}:{}}/>
      <span style={open?{opacity:0}:{}}/>
      <span style={open?{transform:"rotate(-45deg) translate(5px,-5px)"}:{}}/>
    </button>
  );
}

export function Navbar({ onBookClick }) {
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);
  const handleNavClick = (id) => { setMenuOpen(false); scrollTo(id); };
  const handleBook     = ()   => { setMenuOpen(false); onBookClick(); };
  return (
    <nav className={`sc-nav${scrolled?" scrolled":""}`} role="navigation">
      <a className="sc-logo" href="#inicio">Sound<span>Car</span></a>
      <div className={`nav-links${menuOpen?" open":""}`}>
        {NAV_LINKS.map(({ href, label, id }) => (
          <a key={id} href={href} onClick={() => handleNavClick(id)}>{label}</a>
        ))}
        <a className="btn-nav" href="#turnos" onClick={handleBook}>Reservar Turno</a>
      </div>
      <HamburgerButton open={menuOpen} onClick={() => setMenuOpen((p)=>!p)} />
    </nav>
  );
}