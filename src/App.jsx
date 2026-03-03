// src/App.jsx

import { useCallback }        from "react";
import { useToast }           from "./hooks/useToast.js";
import { useStylesheet,
         useScript }          from "./hooks/useExternalScript.js";
import { StyleInjector,
         Toast }              from "./components/ui/StyleInjector.jsx";
import { Navbar }             from "./components/layout/Navbar.jsx";
import { Footer }             from "./components/layout/Footer.jsx";
import { WhatsAppFAB }        from "./components/layout/WhatsAppFAB.jsx";
import { HeroSection }        from "./components/sections/HeroSection.jsx";
import { MarqueeStrip }       from "./components/sections/MarqueeStrip.jsx";
import { ServicesSection }    from "./components/sections/ServicesSection.jsx";
import { TurneraSection }     from "./components/sections/TurneraSection.jsx";
import { AboutSection }       from "./components/sections/AboutSection.jsx";
import { TestimonialsSection } from "./components/sections/TestimonialsSection.jsx";
import { ContactSection }     from "./components/sections/ContactSection.jsx";

export default function App() {
  const { toast, showToast, clearToast } = useToast();

  useStylesheet("https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css", "bs-css");
  useStylesheet("https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css");
  useStylesheet("https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap");
  useScript("https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/js/bootstrap.bundle.min.js", null, "body");
  useScript("https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js", () => window.AOS?.init({ duration:700, once:true, offset:60 }));

  const scrollToTurnos = useCallback(() =>
    document.getElementById("turnos")?.scrollIntoView({ behavior:"smooth" }), []);

  return (
    <>
      <StyleInjector/>
      <Navbar             onBookClick={scrollToTurnos}/>
      <HeroSection        onBookClick={scrollToTurnos}/>
      <MarqueeStrip/>
      <ServicesSection    onBookClick={scrollToTurnos}/>sx
      <TurneraSection     onToast={showToast}/>
      <AboutSection/>
      <TestimonialsSection/>
      <ContactSection     onToast={showToast}/>
      <Footer/>
      <WhatsAppFAB/>
      <Toast msg={toast} onClose={clearToast}/>
    </>
  );
}