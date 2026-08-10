const fs = require('fs');
let code = fs.readFileSync('ServiceDetail_original_true.tsx', 'utf8');

// Tweak 1: Hero
code = code.replace(
  '<div className="sd-hero__copy">',
  '<div className="sd-hero__copy" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>'
);
code = code.replace(
  '<span className="sd-eyebrow"><Sparkles size={14} /> Solução digital Ocean</span>',
  '<span className="sd-eyebrow" style={{ fontSize: "1.25rem", color: "#0A6CFF", marginTop: "-1rem", marginBottom: "2rem" }}><Sparkles size={18} /> Solução Premium — Ocean Group</span>'
);
code = code.replace(
  '<div className="sd-actions">',
  '<div className="sd-actions" style={{ justifyContent: "center" }}>'
);
code = code.replace(
  '<div className="sd-metrics">',
  '<div className="sd-metrics" style={{ justifyContent: "center" }}>'
);

// Tweak 2: Diagnóstico
code = code.replace(
  '<div className="sd-container sd-challenges__grid">',
  '<div className="sd-container sd-challenges__grid" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3rem" }}>'
);
code = code.replace(
  '<div className="sd-challenges__intro">',
  '<div className="sd-challenges__intro" style={{ textAlign: "center", maxWidth: "800px" }}>'
);

// Tweak 3: Sequência de Entrega
code = code.replace(
  '<div className="sd-section__heading sd-section__heading--center">',
  '<div className="sd-section__heading sd-section__heading--center" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "3rem" }}>'
);

// Tweak 4: Efeito de imagem e melhores fotos
// The user asked for an effect "ao passar o mouse, vai mudando de imagem automaticamente" in the Entregáveis section
code = code.replace(
  'const currentDeliverable = deliverables[activeDeliverable] || deliverables[0];',
  `const currentDeliverable = deliverables[activeDeliverable] || deliverables[0];
  const [isHoveringDeliverables, setIsHoveringDeliverables] = useState(false);

  useEffect(() => {
    let interval;
    if (isHoveringDeliverables && deliverables.length > 0) {
      interval = setInterval(() => {
        setActiveDeliverable((prev) => (prev + 1) % deliverables.length);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isHoveringDeliverables, deliverables.length]);`
);

// Replace onMouseEnter with tracking state for auto-rotation
code = code.replace(
  '<div className="sd-tab-rail" role="tablist" aria-label="Entregas da solução">',
  '<div className="sd-tab-rail" role="tablist" aria-label="Entregas da solução" onMouseEnter={() => setIsHoveringDeliverables(true)} onMouseLeave={() => setIsHoveringDeliverables(false)}>'
);

// Apply a better image for fallback if missing
code = code.replace(
  '<div className="sd-frame__icon-fallback"><service.icon size={72} strokeWidth={1.4} /></div>',
  '<img className="sd-frame__img" src="/images/hero_devices.png" alt="Solução" style={{ opacity: 0.8 }} />'
);

// Write back to the actual components file
fs.writeFileSync('components/ServiceDetail.tsx', code);
console.log('Restored and tweaked');
