// src/styles/globalStyles.js

export const GLOBAL_CSS = `
  :root {
    --color-bg:      #0a0a0a; --color-surface: #111111; --color-card:   #181818;
    --color-border:  #2a2a2a; --color-accent:  #e8ff00; --color-accent2:#ff4b00;
    --color-text:    #f0f0f0; --color-muted:   #888;    --color-white:  #ffffff;
    --color-success: #25D366;
    --font-display:  'Bebas Neue', cursive;
    --font-body:     'Outfit', sans-serif;
    --font-mono:     'Space Mono', monospace;
    --radius-sm: 4px; --radius-md: 8px;
    --transition: 0.25s cubic-bezier(0.4,0,0.2,1);
    --spacing-section: 100px;
  }
  *, *::before, *::after { box-sizing: border-box; }
  body { background:var(--color-bg); color:var(--color-text); font-family:var(--font-body); margin:0; overflow-x:hidden; scroll-behavior:smooth; }
  ::-webkit-scrollbar { width:4px; } ::-webkit-scrollbar-track { background:var(--color-surface); } ::-webkit-scrollbar-thumb { background:var(--color-accent); }
  body::before { content:''; position:fixed; inset:0; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E"); pointer-events:none; z-index:9999; opacity:0.4; }
  .sc-section { padding:var(--spacing-section) 0; }
  .section-label { font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.2em; text-transform:uppercase; color:var(--color-accent); display:block; margin-bottom:0.75rem; }
  .section-title { font-family:var(--font-display); font-size:clamp(2.5rem,5vw,4.5rem); line-height:1; color:var(--color-white); margin-bottom:1rem; }
  .section-sub   { color:var(--color-muted); font-size:1rem; max-width:500px; line-height:1.7; }
  .btn-primary-sc { background:var(--color-accent); color:var(--color-bg); border:none; padding:14px 32px; font-weight:700; font-size:0.9rem; letter-spacing:0.05em; text-transform:uppercase; border-radius:var(--radius-sm); cursor:pointer; transition:all var(--transition); text-decoration:none; display:inline-flex; align-items:center; gap:8px; }
  .btn-primary-sc:hover { background:var(--color-white); transform:translateY(-2px); box-shadow:0 8px 24px rgba(232,255,0,0.2); }
  .btn-primary-sc:disabled { opacity:0.4; cursor:not-allowed; transform:none; }
  .btn-outline-sc { background:transparent; color:var(--color-text); border:1px solid var(--color-border); padding:14px 32px; font-weight:500; font-size:0.9rem; letter-spacing:0.05em; text-transform:uppercase; border-radius:var(--radius-sm); cursor:pointer; transition:all var(--transition); text-decoration:none; display:inline-flex; align-items:center; gap:8px; }
  .btn-outline-sc:hover { border-color:var(--color-accent); color:var(--color-accent); }
  .btn-wa { background:var(--color-success); color:#fff; border:none; padding:14px 28px; font-weight:700; font-size:0.9rem; border-radius:var(--radius-sm); cursor:pointer; transition:all var(--transition); text-decoration:none; display:inline-flex; align-items:center; gap:8px; }
  .btn-wa:hover { background:#1ebe5d; transform:translateY(-2px); }
  .sc-nav { position:fixed; top:0; left:0; right:0; z-index:1000; padding:0 2rem; height:64px; display:flex; align-items:center; justify-content:space-between; background:rgba(10,10,10,0.92); backdrop-filter:blur(12px); border-bottom:1px solid var(--color-border); transition:all var(--transition); }
  .sc-nav.scrolled { height:56px; border-bottom-color:var(--color-accent); }
  .sc-logo { font-family:var(--font-display); font-size:1.75rem; color:var(--color-white); letter-spacing:2px; text-decoration:none; }
  .sc-logo span { color:var(--color-accent); }
  .nav-links a { color:var(--color-muted); text-decoration:none; font-size:0.85rem; font-weight:500; letter-spacing:0.05em; text-transform:uppercase; margin-left:2rem; transition:color var(--transition); cursor:pointer; }
  .nav-links a:hover { color:var(--color-accent); }
  .btn-nav { background:var(--color-accent)!important; color:var(--color-bg)!important; padding:8px 20px!important; border-radius:var(--radius-sm)!important; font-weight:700!important; margin-left:2rem!important; }
  .btn-nav:hover { background:var(--color-white)!important; }
  .hamburger { display:none; flex-direction:column; gap:5px; background:none; border:none; cursor:pointer; padding:4px; }
  .hamburger span { display:block; width:24px; height:2px; background:var(--color-text); transition:all var(--transition); }
  .sc-hero { min-height:100vh; display:flex; align-items:center; background:var(--color-bg); padding-top:64px; position:relative; overflow:hidden; }
  .hero-grid-bg { position:absolute; inset:0; background-image:linear-gradient(rgba(232,255,0,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(232,255,0,0.04) 1px,transparent 1px); background-size:60px 60px; mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,black 40%,transparent 100%); }
  .hero-accent-line { position:absolute; left:0; right:0; height:1px; background:var(--color-accent); opacity:0.3; }
  .hero-badge { display:inline-flex; align-items:center; gap:8px; border:1px solid var(--color-border); border-left:3px solid var(--color-accent); padding:6px 14px; font-size:0.75rem; font-family:var(--font-mono); letter-spacing:0.1em; text-transform:uppercase; color:var(--color-muted); margin-bottom:1.5rem; }
  .hero-badge span { color:var(--color-accent); }
  .hero-title { font-family:var(--font-display); font-size:clamp(4rem,10vw,9rem); line-height:0.92; letter-spacing:-1px; color:var(--color-white); margin-bottom:1.5rem; }
  .hero-title em { font-style:normal; color:var(--color-accent); display:block; }
  .hero-desc { font-size:1.1rem; color:var(--color-muted); max-width:480px; line-height:1.7; margin-bottom:2.5rem; }
  .hero-stats { display:flex; gap:2.5rem; margin-top:3rem; padding-top:2rem; border-top:1px solid var(--color-border); }
  .hero-stat-num { font-family:var(--font-display); font-size:2.5rem; color:var(--color-accent); line-height:1; }
  .hero-stat-label { font-size:0.75rem; color:var(--color-muted); text-transform:uppercase; letter-spacing:0.08em; }
  .hero-visual { position:relative; display:flex; justify-content:center; align-items:center; }
  .hero-ring { width:420px; height:420px; border-radius:50%; border:1px solid var(--color-border); display:flex; align-items:center; justify-content:center; position:relative; animation:spin-slow 20s linear infinite; }
  .hero-ring::before { content:''; position:absolute; inset:-1px; border-radius:50%; border:1px solid transparent; border-top-color:var(--color-accent); animation:spin-slow 4s linear infinite reverse; }
  .hero-ring-inner { width:300px; height:300px; border-radius:50%; border:1px solid var(--color-border); display:flex; align-items:center; justify-content:center; font-size:6rem; animation:spin-slow 20s linear infinite reverse; }
  .hero-ring-dots { position:absolute; inset:0; border-radius:50%; }
  .hero-ring-dot { position:absolute; width:8px; height:8px; border-radius:50%; background:var(--color-accent); top:50%; left:50%; transform-origin:0 0; }
  .services-bg { background:var(--color-surface); border-top:1px solid var(--color-border); border-bottom:1px solid var(--color-border); }
  .service-card { background:var(--color-card); border:1px solid var(--color-border); border-radius:var(--radius-sm); padding:2rem 1.75rem; height:100%; transition:all var(--transition); position:relative; overflow:hidden; }
  .service-card::after { content:''; position:absolute; bottom:0; left:0; right:0; height:2px; background:var(--color-accent); transform:scaleX(0); transition:transform var(--transition); }
  .service-card:hover { transform:translateY(-4px); box-shadow:0 16px 40px rgba(0,0,0,0.5); }
  .service-card:hover::after { transform:scaleX(1); }
  .service-icon { font-size:2rem; margin-bottom:1rem; display:block; }
  .service-title { font-weight:700; font-size:1.05rem; color:var(--color-white); margin-bottom:0.5rem; }
  .service-desc  { font-size:0.875rem; color:var(--color-muted); line-height:1.6; margin-bottom:1.25rem; }
  .service-meta  { display:flex; justify-content:space-between; align-items:center; padding-top:1rem; border-top:1px solid var(--color-border); }
  .service-price    { font-family:var(--font-mono); font-size:0.8rem; color:var(--color-accent); }
  .service-duration { font-size:0.75rem; color:var(--color-muted); font-family:var(--font-mono); }
  .turnera-bg { background:var(--color-bg); }
  .turnera-container { background:var(--color-card); border:1px solid var(--color-border); border-radius:var(--radius-md); overflow:hidden; }
  .turnera-steps { display:flex; border-bottom:1px solid var(--color-border); overflow-x:auto; scrollbar-width:none; }
  .turnera-steps::-webkit-scrollbar { display:none; }
  .step-indicator { flex:1; min-width:120px; padding:1rem 1.25rem; display:flex; align-items:center; gap:10px; border-right:1px solid var(--color-border); opacity:0.4; transition:all var(--transition); }
  .step-indicator:last-child { border-right:none; }
  .step-indicator.active { opacity:1; }
  .step-indicator.done   { opacity:0.7; }
  .step-indicator.done .step-num { background:var(--color-accent); color:var(--color-bg); }
  .step-num { width:28px; height:28px; border-radius:50%; border:1px solid var(--color-border); display:flex; align-items:center; justify-content:center; font-family:var(--font-mono); font-size:0.7rem; flex-shrink:0; transition:all var(--transition); }
  .step-indicator.active .step-num { border-color:var(--color-accent); color:var(--color-accent); }
  .step-label { font-size:0.75rem; font-weight:600; text-transform:uppercase; letter-spacing:0.05em; color:var(--color-muted); white-space:nowrap; }
  .step-indicator.active .step-label { color:var(--color-text); }
  .turnera-body { padding:2.5rem; }
  .turnera-step-title { font-family:var(--font-display); font-size:1.8rem; color:var(--color-white); margin-bottom:0.25rem; }
  .turnera-step-sub   { font-size:0.85rem; color:var(--color-muted); margin-bottom:2rem; }
  .service-select-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:0.75rem; }
  .service-option { border:1px solid var(--color-border); border-radius:var(--radius-sm); padding:1rem; cursor:pointer; transition:all var(--transition); display:flex; align-items:flex-start; gap:10px; background:transparent; text-align:left; color:var(--color-text); width:100%; }
  .service-option:hover    { border-color:var(--color-accent); background:rgba(232,255,0,0.03); }
  .service-option.selected { border-color:var(--color-accent); background:rgba(232,255,0,0.06); }
  .service-option-icon  { font-size:1.25rem; flex-shrink:0; }
  .service-option-name  { font-size:0.85rem; font-weight:600; }
  .service-option-price { font-size:0.75rem; color:var(--color-muted); font-family:var(--font-mono); margin-top:2px; }
  .date-grid { display:grid; grid-template-columns:repeat(7,1fr); gap:6px; margin-bottom:2rem; }
  .date-day-header { font-size:0.65rem; text-align:center; color:var(--color-muted); font-family:var(--font-mono); text-transform:uppercase; padding-bottom:6px; }
  .date-cell { aspect-ratio:1; display:flex; flex-direction:column; align-items:center; justify-content:center; border:1px solid transparent; border-radius:var(--radius-sm); cursor:pointer; transition:all var(--transition); font-size:0.85rem; background:transparent; color:var(--color-text); padding:0; }
  .date-cell:hover:not(:disabled) { border-color:var(--color-accent); color:var(--color-accent); }
  .date-cell.selected  { background:var(--color-accent); color:var(--color-bg); font-weight:700; border-color:var(--color-accent); }
  .date-cell:disabled  { opacity:0.25; cursor:not-allowed; }
  .time-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(90px,1fr)); gap:8px; }
  .time-slot { border:1px solid var(--color-border); border-radius:var(--radius-sm); padding:10px 8px; text-align:center; cursor:pointer; font-family:var(--font-mono); font-size:0.8rem; transition:all var(--transition); background:transparent; color:var(--color-text); }
  .time-slot:hover:not(.unavailable) { border-color:var(--color-accent); color:var(--color-accent); }
  .time-slot.selected    { background:var(--color-accent); color:var(--color-bg); font-weight:700; border-color:var(--color-accent); }
  .time-slot.unavailable { opacity:0.25; cursor:not-allowed; text-decoration:line-through; }
  .sc-field { margin-bottom:1rem; }
  .sc-label { display:block; font-size:0.78rem; font-weight:600; text-transform:uppercase; letter-spacing:0.08em; color:var(--color-muted); margin-bottom:6px; }
  .sc-input { width:100%; background:rgba(255,255,255,0.04); border:1px solid var(--color-border); border-radius:var(--radius-sm); padding:12px 14px; color:var(--color-text); font-family:var(--font-body); font-size:0.9rem; transition:all var(--transition); outline:none; }
  .sc-input:focus { border-color:var(--color-accent); background:rgba(232,255,0,0.03); box-shadow:0 0 0 3px rgba(232,255,0,0.08); }
  .sc-input::placeholder { color:var(--color-muted); opacity:0.6; }
  .sc-textarea { resize:vertical; min-height:110px; }
  .confirmation-box { background:rgba(232,255,0,0.05); border:1px solid rgba(232,255,0,0.2); border-radius:var(--radius-sm); padding:2rem; margin-bottom:1.5rem; }
  .confirmation-detail { display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid var(--color-border); font-size:0.9rem; }
  .confirmation-detail:last-child { border-bottom:none; }
  .confirmation-detail-label { color:var(--color-muted); font-size:0.75rem; text-transform:uppercase; letter-spacing:0.06em; min-width:80px; font-family:var(--font-mono); }
  .confirmation-detail-val   { color:var(--color-white); font-weight:500; }
  .send-options { display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; }
  .testimonials-bg { background:var(--color-surface); border-top:1px solid var(--color-border); border-bottom:1px solid var(--color-border); }
  .testimonial-card { background:var(--color-bg); border:1px solid var(--color-border); border-radius:var(--radius-sm); padding:2rem; height:100%; position:relative; }
  .testimonial-card::before { content:'"'; position:absolute; top:1rem; right:1.5rem; font-family:var(--font-display); font-size:5rem; color:var(--color-accent); opacity:0.15; line-height:1; }
  .testimonial-stars  { color:var(--color-accent); font-size:0.9rem; letter-spacing:2px; margin-bottom:1rem; }
  .testimonial-text   { font-size:0.95rem; color:var(--color-muted); line-height:1.7; margin-bottom:1.5rem; font-style:italic; }
  .testimonial-author { font-weight:700; font-size:0.9rem; color:var(--color-white); }
  .testimonial-car    { font-size:0.75rem; color:var(--color-muted); font-family:var(--font-mono); }
  .contact-bg { background:var(--color-bg); }
  .contact-info-card { background:var(--color-card); border:1px solid var(--color-border); border-radius:var(--radius-sm); padding:2rem; height:100%; }
  .contact-form-card { background:var(--color-card); border:1px solid var(--color-border); border-radius:var(--radius-sm); padding:2.5rem; }
  .contact-info-item { display:flex; gap:1rem; padding:1.25rem 0; border-bottom:1px solid var(--color-border); }
  .contact-info-item:last-child { border-bottom:none; padding-bottom:0; }
  .contact-info-icon  { font-size:1.25rem; flex-shrink:0; margin-top:2px; }
  .contact-info-label { font-size:0.7rem; text-transform:uppercase; letter-spacing:0.1em; color:var(--color-muted); font-family:var(--font-mono); margin-bottom:3px; }
  .contact-info-val   { font-size:0.95rem; font-weight:500; color:var(--color-white); }
  .sc-toast { position:fixed; bottom:2rem; right:2rem; z-index:9999; background:var(--color-card); border:1px solid var(--color-accent); border-left:4px solid var(--color-accent); border-radius:var(--radius-sm); padding:1rem 1.5rem; max-width:340px; animation:toast-in 0.3s ease; box-shadow:0 8px 30px rgba(0,0,0,0.5); }
  .sc-toast-title { font-weight:700; color:var(--color-white); font-size:0.9rem; }
  .sc-toast-msg   { font-size:0.8rem; color:var(--color-muted); margin-top:3px; }
  .sc-footer { background:var(--color-surface); border-top:1px solid var(--color-border); padding:3rem 0 1.5rem; }
  .footer-logo    { font-family:var(--font-display); font-size:2rem; color:var(--color-white); letter-spacing:2px; }
  .footer-logo span { color:var(--color-accent); }
  .footer-tagline { font-size:0.8rem; color:var(--color-muted); margin-top:4px; }
  .footer-divider { border-color:var(--color-border); margin:2rem 0 1rem; }
  .footer-copy    { font-size:0.75rem; color:var(--color-muted); font-family:var(--font-mono); }
  .sc-marquee { background:var(--color-accent); color:var(--color-bg); overflow:hidden; white-space:nowrap; padding:10px 0; }
  .sc-marquee-inner { display:inline-flex; animation:marquee 18s linear infinite; }
  .sc-marquee-item  { font-family:var(--font-display); font-size:1.1rem; letter-spacing:2px; padding:0 2.5rem; display:inline-flex; align-items:center; gap:1rem; }
  .sc-marquee-dot   { width:6px; height:6px; border-radius:50%; background:var(--color-bg); opacity:0.4; flex-shrink:0; }
  .success-check { width:64px; height:64px; border-radius:50%; background:rgba(37,211,102,0.1); border:2px solid var(--color-success); display:flex; align-items:center; justify-content:center; font-size:1.75rem; margin:0 auto 1.5rem; animation:pop-in 0.4s cubic-bezier(0.34,1.56,0.64,1); }
  @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes marquee   { from{transform:translateX(0)} to{transform:translateX(-50%)} }
  @keyframes toast-in  { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes pop-in    { from{transform:scale(0);opacity:0} to{transform:scale(1);opacity:1} }
  @media(max-width:768px){
    .hamburger{display:flex} .nav-links{display:none}
    .nav-links.open{display:flex;flex-direction:column;position:fixed;top:64px;left:0;right:0;background:var(--color-surface);padding:1.5rem 2rem;border-bottom:1px solid var(--color-border);z-index:999;}
    .nav-links.open a{margin-left:0;margin-bottom:1rem;font-size:1rem;} .btn-nav{margin-left:0!important;}
  }
  @media(max-width:991px){ .hero-ring{width:280px;height:280px} .hero-ring-inner{width:200px;height:200px;font-size:4rem} .hero-visual{margin-top:3rem} }
  @media(max-width:576px){ .turnera-body{padding:1.5rem} .date-grid{grid-template-columns:repeat(5,1fr)} .send-options{grid-template-columns:1fr} }
`;
