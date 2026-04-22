"use client";

import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════
const EXPERIENCIAS = [
  { id: 1, tipo: "restaurante", emoji: "🥩", nombre: "Don Julio", barrio: "Palermo", descripcion: "La parrilla más icónica de Buenos Aires. Wagyu, vinos de autor y atmósfera inigualable.", ocasion: ["pareja","celebración","negocios"], humor: ["sofisticado","especial"], presupuesto: "alto", grupo: ["2","4"], paquetes: [{ nombre: "Experiencia Completa para 2", precio: 180000, incluye: "Entrada, plato principal wagyu, postre y botella de vino Malbec", comision: 30000 },{ nombre: "Mesa VIP para 4", precio: 320000, incluye: "Menú completo de 4 pasos + 2 botellas de vino seleccionadas", comision: 55000 }] },
  { id: 2, tipo: "bar", emoji: "🍸", nombre: "Presidente Bar", barrio: "Palermo Soho", descripcion: "Speakeasy moderno con coctelería de autor. Los mejores Old Fashioned de la ciudad.", ocasion: ["amigos","pareja","casual"], humor: ["relajado","con onda"], presupuesto: "medio", grupo: ["2","4","6"], paquetes: [{ nombre: "Experiencia de Cócteles para 2", precio: 65000, incluye: "4 cócteles de autor + tabla de picadas premium", comision: 12000 },{ nombre: "Experiencia Grupal hasta 6", precio: 180000, incluye: "Champagne + 3 rondas de cócteles + entrada de cocina", comision: 32000 }] },
  { id: 3, tipo: "experiencia", emoji: "🎨", nombre: "Taller & Vino en La Boca", barrio: "La Boca", descripcion: "Pintá un cuadro con un artista local mientras tomás vino. Te llevás tu obra a casa.", ocasion: ["pareja","amigos","cumpleaños"], humor: ["creativo","relajado"], presupuesto: "medio", grupo: ["2","4"], paquetes: [{ nombre: "Taller para 2", precio: 75000, incluye: "2hs de taller + materiales + botella de vino + cuadro para llevar", comision: 15000 }] },
  { id: 4, tipo: "experiencia", emoji: "⚽", nombre: "Día de Fútbol en La Bombonera", barrio: "La Boca", descripcion: "Partido de Boca + cena en bodegón histórico. La experiencia más porteña.", ocasion: ["amigos","celebración"], humor: ["adrenalina","animado"], presupuesto: "medio", grupo: ["2","4","6"], paquetes: [{ nombre: "Paquete Boca para 2", precio: 120000, incluye: "2 entradas + cena de 2 pasos + transporte", comision: 22000 },{ nombre: "Grupo de 4", precio: 220000, incluye: "4 entradas + cena grupal + guía local + transporte", comision: 40000 }] },
  { id: 5, tipo: "restaurante", emoji: "✨", nombre: "Mishiguene", barrio: "Palermo", descripcion: "Alta cocina judeo-argentina. Técnica de vanguardia con alma porteña.", ocasion: ["pareja","especial","aniversario"], humor: ["sofisticado","especial"], presupuesto: "alto", grupo: ["2","4"], paquetes: [{ nombre: "Menú Degustación para 2", precio: 160000, incluye: "6 pasos + maridaje de vinos", comision: 28000 }] },
  { id: 6, tipo: "bar", emoji: "🎵", nombre: "Notorious Jazz Club", barrio: "Recoleta", descripcion: "El mejor jazz en vivo de Buenos Aires. Música, coctelería y ambiente que transporta.", ocasion: ["pareja","amigos","casual"], humor: ["relajado","sofisticado"], presupuesto: "medio", grupo: ["2","4"], paquetes: [{ nombre: "Experiencia de Jazz para 2", precio: 80000, incluye: "Entrada al show + 2 cócteles + tabla de quesos", comision: 14000 }] },
  { id: 7, tipo: "experiencia", emoji: "🚢", nombre: "Sunset en el Delta", barrio: "Tigre", descripcion: "Navegación privada al atardecer con cena a bordo. Mágico e irrepetible.", ocasion: ["pareja","aniversario"], humor: ["especial","romántico"], presupuesto: "alto", grupo: ["2"], paquetes: [{ nombre: "Navegación Privada", precio: 280000, incluye: "3hs navegación + cena 3 pasos + champagne + transfer", comision: 50000 }] },
  { id: 8, tipo: "restaurante", emoji: "☕", nombre: "El Federal", barrio: "San Telmo", descripcion: "Bar notable porteño desde 1864. Medialunas de manteca y café con leche.", ocasion: ["casual","pareja"], humor: ["relajado","nostálgico"], presupuesto: "bajo", grupo: ["1","2","4"], paquetes: [{ nombre: "Tarde Porteña para 2", precio: 18000, incluye: "Café + facturas + medialunas + postre de la casa", comision: 3000 }] },
  { id: 9, tipo: "experiencia", emoji: "🚴", nombre: "Bike Tour por Palermo", barrio: "Palermo", descripcion: "Recorré los bosques, lagos y rosedal en bici con un guía local. Ideal para la mañana.", ocasion: ["amigos","casual","pareja"], humor: ["animado","relajado","creativo"], presupuesto: "bajo", grupo: ["1","2","4"], paquetes: [{ nombre: "Tour Mañanero para 2", precio: 35000, incluye: "3hs de tour guiado + bici + casco + desayuno en café del parque", comision: 7000 }] },
  { id: 10, tipo: "experiencia", emoji: "🧘", nombre: "Yoga & Brunch en Puerto Madero", barrio: "Puerto Madero", descripcion: "Clase de yoga al aire libre frente al río seguida de brunch saludable. Plan perfecto de domingo.", ocasion: ["amigos","casual","pareja"], humor: ["relajado","creativo"], presupuesto: "medio", grupo: ["1","2","4"], paquetes: [{ nombre: "Yoga + Brunch para 2", precio: 55000, incluye: "Clase de yoga de 1hr + brunch completo + jugos naturales + mat de regalo", comision: 10000 }] }
];

const PREGUNTAS = [
  { id: "ocasion", pregunta: "¿Qué los trae?", sub: "Contanos la ocasión", opciones: [{ valor:"pareja", label:"Plan romántico", emoji:"💑" },{ valor:"amigos", label:"Con amigos", emoji:"🥂" },{ valor:"celebración", label:"Cumple / aniversario", emoji:"🎉" },{ valor:"negocios", label:"Reunión de laburo", emoji:"🤝" },{ valor:"casual", label:"Sin motivo", emoji:"😎" }] },
  { id: "grupo", pregunta: "¿Cuántos van?", sub: "Para reservar el espacio ideal", opciones: [{ valor:"1", label:"Solo yo", emoji:"🧍" },{ valor:"2", label:"Somos dos", emoji:"👫" },{ valor:"4", label:"3 o 4", emoji:"👥" },{ valor:"6", label:"5 o más", emoji:"🎊" }] },
  { id: "presupuesto", pregunta: "¿Qué presupuesto manejan?", sub: "Por persona, todo incluido", opciones: [{ valor:"bajo", label:"Hasta $20.000", emoji:"💸" },{ valor:"medio", label:"$20.000 – $60.000", emoji:"💳" },{ valor:"alto", label:"Sin techo", emoji:"💎" }] },
  { id: "humor", pregunta: "¿Qué vibra buscan?", sub: "La onda del día", opciones: [{ valor:"relajado", label:"Tranqui", emoji:"☀️" },{ valor:"animado", label:"Con energía", emoji:"⚡" },{ valor:"sofisticado", label:"Algo especial", emoji:"🕯️" },{ valor:"creativo", label:"Algo distinto", emoji:"🎨" },{ valor:"adrenalina", label:"Adrenalina", emoji:"🔥" }] }
];

const TIPOS_LABEL = { restaurante: "Restaurante", bar: "Bar", experiencia: "Experiencia" };

// ─── Buenos Aires palette ───
const CREMA = "#f5ede0";      // fondo principal (papel antiguo)
const CREMA_OSCURO = "#e8dcc3"; // secundario
const TINTA = "#1a2520";       // texto principal (verde-negro botella)
const TERRACOTA = "#c8502d";   // acento principal (fileteado, ladrillo)
const VERDE = "#3d5c4f";       // verde botánico (parques, azulejos)
const DORADO = "#b8893d";      // dorado viejo (cafés notables)
const ROSADO = "#d9946c";      // atardecer porteño

// ═══════════════════════════════════════════════════════════
// STORAGE
// ═══════════════════════════════════════════════════════════
const getReservas = async () => { try { const r = localStorage.getItem("reservas"); return r ? JSON.parse(r) : []; } catch { return []; } };
const saveReservas = async (list) => { try { localStorage.setItem("reservas", JSON.stringify(list)); } catch {} };
const getExperienciasCustom = async () => { try { const r = localStorage.getItem("experiencias_custom"); return r ? JSON.parse(r) : []; } catch { return []; } };
const saveExperienciasCustom = async (list) => { try { localStorage.setItem("experiencias_custom", JSON.stringify(list)); } catch {} };
const getAllExperiencias = async () => { const custom = await getExperienciasCustom(); return [...EXPERIENCIAS, ...custom]; };

// ═══════════════════════════════════════════════════════════
// DECORATIVE SVG — Buenos Aires ornaments (filete-inspired)
// ═══════════════════════════════════════════════════════════
const Ornamento = ({ color = TERRACOTA, size = 40 }) => (
  <svg width={size} height={size / 3} viewBox="0 0 120 40" fill="none">
    <path d="M10 20 Q 30 5, 50 20 T 90 20" stroke={color} strokeWidth="1.5" fill="none" />
    <circle cx="60" cy="20" r="3" fill={color} />
    <path d="M50 20 Q 55 15, 60 20 Q 65 25, 70 20" stroke={color} strokeWidth="1" fill="none" />
    <circle cx="10" cy="20" r="1.5" fill={color} />
    <circle cx="110" cy="20" r="1.5" fill={color} />
  </svg>
);

const Estrella = ({ color = DORADO, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill={color} />
  </svg>
);

const Sello = ({ color = TERRACOTA }) => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="36" stroke={color} strokeWidth="1.5" strokeDasharray="2 3" opacity="0.5" />
    <circle cx="40" cy="40" r="30" stroke={color} strokeWidth="1" opacity="0.4" />
    <text x="40" y="36" textAnchor="middle" fill={color} fontSize="6" letterSpacing="1.5" fontFamily="serif" opacity="0.7">BUENOS AIRES</text>
    <text x="40" y="48" textAnchor="middle" fill={color} fontSize="5" letterSpacing="1" fontFamily="serif" opacity="0.7">★ ARGENTINA ★</text>
  </svg>
);

// ═══════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════
export default function Page() {
  const [rol, setRol] = useState("cliente");

  return (
    <div style={{ minHeight: "100vh", background: CREMA, color: TINTA, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;0,9..144,900;1,9..144,300;1,9..144,400;1,9..144,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,600&family=DM+Mono:ital,wght@0,400;0,500;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${CREMA}; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes sway { 0%,100%{transform:rotate(-2deg)} 50%{transform:rotate(2deg)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideIn { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:translateX(0)} }
        @keyframes stampIn { from{opacity:0;transform:scale(0.5) rotate(-25deg)} to{opacity:0.85;transform:scale(1) rotate(-12deg)} }
        input, textarea, select { font-family: 'Cormorant Garamond', Georgia, serif; }
        input:focus, textarea:focus, select:focus { border-color: ${TERRACOTA} !important; outline: none; }
        button { font-family: inherit; }
        /* Paper texture */
        .paper-texture {
          background-image:
            radial-gradient(circle at 20% 30%, rgba(184, 137, 61, 0.04) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(200, 80, 45, 0.03) 0%, transparent 40%),
            radial-gradient(circle at 50% 90%, rgba(61, 92, 79, 0.03) 0%, transparent 40%);
        }
        .grain::before {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: 0.35;
          z-index: 1;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' seed='5'/%3E%3CfeColorMatrix values='0 0 0 0 0.1 0 0 0 0 0.08 0 0 0 0 0.05 0 0 0 0.15 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
      `}</style>

      <div className="grain paper-texture" style={{ minHeight: "100vh", position: "relative" }}>

        {/* Demo mode toggle */}
        <div style={{ background: TINTA, color: CREMA, padding: "7px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", fontSize: "11px", position: "relative", zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: DORADO, fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            <span>◉</span><span>Modo demo</span>
          </div>
          <div style={{ display: "flex", gap: "4px" }}>
            {[{ id: "cliente", label: "Cliente" }, { id: "admin", label: "Admin" }, { id: "restaurante", label: "Partner" }].map(r => (
              <button key={r.id} onClick={() => setRol(r.id)}
                style={{ background: rol === r.id ? TERRACOTA : "transparent", color: CREMA, border: `1px solid ${rol === r.id ? TERRACOTA : "#3a4540"}`, borderRadius: "2px", padding: "4px 10px", fontSize: "11px", cursor: "pointer", fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em", transition: "all 0.15s" }}>
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {rol === "cliente" && <VistaCliente />}
        {rol === "admin" && <VistaAdmin />}
        {rol === "restaurante" && <VistaRestaurante />}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// NAV
// ═══════════════════════════════════════════════════════════
function Nav({ onHome, subtitle }) {
  return (
    <nav style={{ background: CREMA, borderBottom: `1px solid ${TINTA}`, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
      <div onClick={onHome} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="18" fill={TERRACOTA} />
          <path d="M12 20 Q 20 8, 28 20" stroke={CREMA} strokeWidth="1.5" fill="none" />
          <circle cx="20" cy="20" r="2.5" fill={CREMA} />
          <path d="M14 20 Q 20 26, 26 20" stroke={CREMA} strokeWidth="1" fill="none" opacity="0.7" />
        </svg>
        <div>
          <div style={{ fontSize: "22px", fontFamily: "'Fraunces', serif", fontWeight: 600, color: TINTA, letterSpacing: "-0.02em", lineHeight: 1 }}>Vivila</div>
          <div style={{ fontSize: "9px", fontFamily: "'DM Mono', monospace", color: TERRACOTA, letterSpacing: "0.2em", marginTop: "2px", textTransform: "uppercase" }}>Buenos Aires · Est. 2026</div>
        </div>
      </div>
      <span style={{ fontSize: "11px", color: VERDE, fontFamily: "'DM Mono', monospace", letterSpacing: "0.15em", textTransform: "uppercase" }}>{subtitle}</span>
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════
// VISTA CLIENTE
// ═══════════════════════════════════════════════════════════
function VistaCliente() {
  const [vista, setVista] = useState("inicio");
  const [respuestas, setRespuestas] = useState({});
  const [pasoActual, setPasoActual] = useState(0);
  const [recomendacion, setRecomendacion] = useState(null);
  const [paqueteSel, setPaqueteSel] = useState(null);
  const [fade, setFade] = useState(true);
  const [reservaData, setReservaData] = useState({ nombre: "", email: "", telefono: "", fecha: "", hora: "", nota: "" });
  const [reservaEnviada, setReservaEnviada] = useState(false);
  const [hoveredOp, setHoveredOp] = useState(null);
  const [hoveredPq, setHoveredPq] = useState(null);
  const [procesandoPago, setProcesandoPago] = useState(false);

  const transicion = (fn) => { setFade(false); setTimeout(() => { fn(); setFade(true); }, 240); };

  const seleccionar = (id, valor) => {
    const nuevas = { ...respuestas, [id]: valor };
    setRespuestas(nuevas);
    if (pasoActual < PREGUNTAS.length - 1) transicion(() => setPasoActual(p => p + 1));
    else transicion(() => { setVista("cargando"); buscarExp(nuevas); });
  };

  const buscarExp = async (resp) => {
    try {
      const todasExp = await getAllExperiencias();
      const cat = todasExp.map(e => `ID:${e.id} | ${e.nombre} (${e.tipo}, ${e.barrio}) | ocasion: ${e.ocasion.join(",")} | humor: ${e.humor.join(",")} | presupuesto: ${e.presupuesto} | grupo: ${e.grupo.join(",")} | "${e.descripcion}"`).join("\n");
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          system: `Sos un curador de experiencias en Buenos Aires, con tono porteño cálido y culto. Elegí LA experiencia perfecta del catálogo.
Respondé SOLO JSON válido sin markdown:
{"experiencia_id": number, "titular": "frase literaria y porteña de máximo 7 palabras", "por_que": "oración de por qué, con onda porteña pero culta", "momento_clave": "describí el momento más especial con detalle sensorial", "frase_cierre": "frase corta y cálida para cerrar"}`,
          messages: [{ role: "user", content: `Perfil: ocasión=${resp.ocasion}, grupo=${resp.grupo}, presupuesto=${resp.presupuesto}, humor=${resp.humor}\n\nCatálogo:\n${cat}` }]
        })
      });
      const data = await res.json();
      const parsed = JSON.parse(data.content[0].text.trim());
      const exp = todasExp.find(e => e.id === parsed.experiencia_id) || todasExp[0];
      setRecomendacion({ ...parsed, experiencia: exp });
      transicion(() => setVista("resultado"));
    } catch {
      const todasExp = await getAllExperiencias();
      setRecomendacion({ experiencia: todasExp[0], titular: "Tu plan ideal en Buenos Aires", por_que: "Encontramos el lugar indicado para ustedes.", momento_clave: "Un momento que van a recordar.", frase_cierre: "Va a estar buenísimo 🌿" });
      transicion(() => setVista("resultado"));
    }
  };

  const confirmarReserva = async () => {
    setProcesandoPago(true);
    await new Promise(r => setTimeout(r, 2200));
    const reservas = await getReservas();
    const nueva = {
      id: `VIV-${Date.now().toString().slice(-6)}`,
      experienciaId: recomendacion.experiencia.id,
      experienciaNombre: recomendacion.experiencia.nombre,
      experienciaEmoji: recomendacion.experiencia.emoji,
      experienciaBarrio: recomendacion.experiencia.barrio,
      paquete: paqueteSel.nombre, incluye: paqueteSel.incluye,
      total: paqueteSel.precio, comision: paqueteSel.comision,
      pagoRestaurante: paqueteSel.precio - paqueteSel.comision,
      cliente: reservaData.nombre, email: reservaData.email, telefono: reservaData.telefono,
      fecha: reservaData.fecha, hora: reservaData.hora, nota: reservaData.nota,
      estado: "pendiente", creadaEn: new Date().toISOString(), pagoEstado: "pagado"
    };
    await saveReservas([nueva, ...reservas]);
    setProcesandoPago(false);
    transicion(() => setReservaEnviada(true));
  };

  const reiniciar = () => {
    transicion(() => {
      setVista("inicio"); setRespuestas({}); setPasoActual(0);
      setRecomendacion(null); setPaqueteSel(null);
      setReservaData({ nombre:"", email:"", telefono:"", fecha:"", hora:"", nota:"" });
      setReservaEnviada(false); setHoveredOp(null);
    });
  };

  const inpStyle = { width:"100%", padding:"12px 14px", border:`1.5px solid ${TINTA}`, borderRadius:"2px", fontSize:"16px", color: TINTA, background: "transparent", outline:"none", transition:"all 0.2s", fontStyle: "italic" };

  return (
    <>
      <Nav onHome={reiniciar} subtitle="Experiencias curadas" />
      <div style={{ maxWidth:"620px", margin:"0 auto", padding:"32px 24px 60px", transition:"opacity 0.24s, transform 0.24s", opacity: fade ? 1 : 0, transform: fade ? "translateY(0)" : "translateY(8px)", position: "relative", zIndex: 2 }}>

        {/* ─── INICIO ─── */}
        {vista === "inicio" && (
          <div style={{ textAlign:"center", paddingTop:"20px" }}>

            {/* Sello estilo postal */}
            <div style={{ position: "absolute", top: "40px", right: "20px", opacity: 0.85, animation: "stampIn 0.8s ease-out", transform: "rotate(-12deg)", transformOrigin: "center" }}>
              <Sello />
            </div>

            {/* Tag superior */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginBottom: "28px", color: VERDE, fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase" }}>
              <span>⋆</span><span>Planes únicos · Hecho con alma</span><span>⋆</span>
            </div>

            {/* Título principal */}
            <h1 style={{ fontSize:"clamp(56px, 14vw, 96px)", fontFamily:"'Fraunces', serif", fontWeight:400, lineHeight:0.92, letterSpacing:"-0.03em", color: TINTA, marginBottom:"8px" }}>
              Vivila como<br />
              <span style={{ fontStyle:"italic", color: TERRACOTA, fontWeight: 500, position: "relative", display: "inline-block" }}>
                un porteño
                <svg style={{ position: "absolute", bottom: "-18px", left: "-10%", width: "120%" }} viewBox="0 0 200 20" preserveAspectRatio="none">
                  <path d="M5 12 Q 50 2, 100 10 T 195 8" stroke={TERRACOTA} strokeWidth="2" fill="none" opacity="0.6" />
                </svg>
              </span>
            </h1>

            <div style={{ margin: "36px auto 16px", display: "flex", justifyContent: "center" }}>
              <Ornamento color={DORADO} size={120} />
            </div>

            <p style={{ fontSize:"19px", color: TINTA, lineHeight:1.55, maxWidth:"380px", margin:"0 auto 40px", fontWeight:400, fontStyle: "italic", opacity: 0.85 }}>
              Contanos qué buscan y armamos el plan perfecto — desde parrillas hasta navegación por el Delta.
            </p>

            <button onClick={() => transicion(() => setVista("preguntas"))}
              style={{ background: TINTA, color: CREMA, border:"none", borderRadius:"2px", padding:"18px 48px", fontSize:"12px", fontWeight:500, cursor:"pointer", fontFamily: "'DM Mono', monospace", letterSpacing: "0.3em", textTransform: "uppercase", transition:"all 0.2s", position: "relative" }}
              onMouseEnter={e => { e.target.style.background = TERRACOTA; e.target.style.transform = "translate(-2px, -2px)"; e.target.style.boxShadow = `4px 4px 0 ${TINTA}`; }}
              onMouseLeave={e => { e.target.style.background = TINTA; e.target.style.transform = "translate(0,0)"; e.target.style.boxShadow = "none"; }}>
              Empezar —→
            </button>

            {/* Chips - 3 rows con estilo editorial */}
            <div style={{ marginTop: "56px", borderTop: `1px dashed ${TINTA}`, paddingTop: "28px", opacity: 0.7 }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.3em", color: VERDE, marginBottom: "14px", textTransform: "uppercase" }}>
                Qué vas a encontrar
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", justifyContent: "center", fontSize: "14px", color: TINTA, fontStyle: "italic" }}>
                {["Parrillas", "Bares notables", "Talleres", "Fútbol", "Delta", "Jazz", "Bike Tours", "Wellness"].map((t, i) => (
                  <span key={t}>{t}{i < 7 && <span style={{ color: TERRACOTA, margin: "0 2px 0 12px" }}>·</span>}</span>
                ))}
              </div>
            </div>

            {/* Footer decorativo */}
            <div style={{ marginTop: "60px", display: "flex", justifyContent: "center", alignItems: "center", gap: "16px", fontFamily: "'DM Mono', monospace", fontSize: "10px", color: VERDE, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.6 }}>
              <span>Palermo</span><span>·</span><span>San Telmo</span><span>·</span><span>Recoleta</span><span>·</span><span>La Boca</span>
            </div>
          </div>
        )}

        {/* ─── PREGUNTAS ─── */}
        {vista === "preguntas" && (
          <div>
            {/* Progress estilo cuño */}
            <div style={{ marginBottom:"44px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px", fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: VERDE }}>
                <span>Carta Nº {String(pasoActual+1).padStart(2, '0')} / {String(PREGUNTAS.length).padStart(2, '0')}</span>
                <span style={{ color: TERRACOTA }}>{Math.round(((pasoActual+1)/PREGUNTAS.length)*100)}%</span>
              </div>
              <div style={{ height:"2px", background: CREMA_OSCURO, position: "relative", overflow: "hidden" }}>
                <div style={{ height:"100%", width:`${((pasoActual+1)/PREGUNTAS.length)*100}%`, background: TERRACOTA, transition:"width 0.4s ease" }} />
              </div>
            </div>

            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: VERDE, marginBottom: "10px" }}>
              {PREGUNTAS[pasoActual].sub}
            </div>
            <h2 style={{ fontSize:"clamp(36px, 8vw, 54px)", fontFamily:"'Fraunces', serif", fontWeight: 400, color: TINTA, marginBottom:"36px", lineHeight:1.05, letterSpacing:"-0.02em" }}>
              {PREGUNTAS[pasoActual].pregunta.split(/(\?)/).map((part, i) =>
                part === "?" ? <span key={i} style={{ color: TERRACOTA, fontStyle: "italic" }}>{part}</span> : part
              )}
            </h2>

            <div style={{ display:"flex", flexDirection:"column", gap:"0" }}>
              {PREGUNTAS[pasoActual].opciones.map((op, i) => {
                const h = hoveredOp === op.valor;
                return (
                  <button key={op.valor} onClick={() => { setHoveredOp(null); seleccionar(PREGUNTAS[pasoActual].id, op.valor); }}
                    onMouseEnter={() => setHoveredOp(op.valor)} onMouseLeave={() => setHoveredOp(null)}
                    style={{
                      background: h ? TINTA : "transparent",
                      border: "none",
                      borderBottom: `1px solid ${h ? TINTA : "rgba(26,37,32,0.15)"}`,
                      borderTop: i === 0 ? `1px solid rgba(26,37,32,0.15)` : "none",
                      padding: "22px 8px",
                      fontSize:"19px",
                      textAlign:"left",
                      cursor:"pointer",
                      color: h ? CREMA : TINTA,
                      display:"flex",
                      alignItems:"center",
                      gap:"20px",
                      transition:"all 0.2s",
                      fontFamily: "'Fraunces', serif",
                      fontWeight: h ? 500 : 400,
                      fontStyle: h ? "italic" : "normal",
                      paddingLeft: h ? "20px" : "8px"
                    }}>
                    <span style={{ fontSize:"26px", filter: h ? "none" : "grayscale(0.2)", transition: "filter 0.2s" }}>{op.emoji}</span>
                    <span style={{ flex: 1 }}>{op.label}</span>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: h ? DORADO : "transparent", letterSpacing: "0.1em", transition: "color 0.2s" }}>→</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── CARGANDO ─── */}
        {vista === "cargando" && (
          <div style={{ textAlign:"center", padding:"100px 0" }}>
            <div style={{ animation: "sway 2s ease-in-out infinite", marginBottom: "32px", display: "inline-block" }}>
              <Ornamento color={TERRACOTA} size={180} />
            </div>
            <h3 style={{ fontSize:"28px", fontFamily:"'Fraunces', serif", fontWeight:400, fontStyle: "italic", marginBottom:"10px", color: TINTA }}>
              Curando tu experiencia
            </h3>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: VERDE, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              Seleccionando el mejor plan
            </div>
          </div>
        )}

        {/* ─── RESULTADO ─── */}
        {vista === "resultado" && recomendacion && !paqueteSel && (
          <div>
            {/* Tarjeta principal - estilo postal */}
            <div style={{ background: CREMA, border: `1px solid ${TINTA}`, padding: "32px", marginBottom: "20px", position: "relative", boxShadow: `6px 6px 0 ${TINTA}` }}>

              {/* Stamp "aprobado" */}
              <div style={{ position: "absolute", top: "18px", right: "18px", transform: "rotate(8deg)", opacity: 0.9 }}>
                <div style={{ border: `2px solid ${TERRACOTA}`, padding: "4px 10px", fontFamily: "'DM Mono', monospace", fontSize: "9px", letterSpacing: "0.2em", color: TERRACOTA, textTransform: "uppercase" }}>
                  ✓ Curado por IA
                </div>
              </div>

              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.3em", color: VERDE, textTransform: "uppercase", marginBottom: "20px" }}>
                Nº {String(recomendacion.experiencia.id).padStart(3, '0')} · {TIPOS_LABEL[recomendacion.experiencia.tipo]} · {recomendacion.experiencia.barrio}
              </div>

              <div style={{ fontSize:"56px", marginBottom:"8px" }}>{recomendacion.experiencia.emoji}</div>

              <h2 style={{ fontSize:"clamp(32px, 7vw, 44px)", fontFamily:"'Fraunces', serif", fontWeight:500, marginBottom:"12px", lineHeight:1.0, letterSpacing: "-0.02em", color: TINTA }}>
                {recomendacion.experiencia.nombre}
              </h2>

              {/* Línea decorativa */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "16px 0 20px" }}>
                <div style={{ flex: 1, height: "1px", background: TERRACOTA, opacity: 0.3 }} />
                <Estrella color={DORADO} size={12} />
                <div style={{ flex: 1, height: "1px", background: TERRACOTA, opacity: 0.3 }} />
              </div>

              {/* Titular IA */}
              <p style={{ fontSize:"22px", color: TERRACOTA, fontStyle: "italic", marginBottom:"20px", fontFamily: "'Fraunces', serif", fontWeight: 400, lineHeight: 1.2 }}>
                "{recomendacion.titular}"
              </p>

              <p style={{ fontSize:"17px", color: TINTA, lineHeight:1.6, marginBottom:"22px", opacity: 0.85 }}>
                {recomendacion.por_que}
              </p>

              {/* Caja "el momento" */}
              <div style={{ borderTop: `1px dashed ${TINTA}`, borderBottom: `1px dashed ${TINTA}`, padding: "18px 0", margin: "8px 0" }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.25em", color: DORADO, textTransform: "uppercase", marginBottom: "8px" }}>
                  ❋ El momento ❋
                </div>
                <p style={{ fontSize:"15px", color: TINTA, lineHeight:1.65, fontStyle: "italic", opacity: 0.9 }}>
                  {recomendacion.momento_clave}
                </p>
              </div>
            </div>

            {/* Paquetes */}
            <div style={{ margin: "32px 0 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
                <div style={{ flex: 1, height: "1px", background: TINTA, opacity: 0.3 }} />
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.3em", color: TINTA, textTransform: "uppercase" }}>
                  Elegí tu paquete
                </span>
                <div style={{ flex: 1, height: "1px", background: TINTA, opacity: 0.3 }} />
              </div>

              <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
                {recomendacion.experiencia.paquetes.map((p, i) => {
                  const h = hoveredPq === i;
                  return (
                    <button key={i} onMouseEnter={() => setHoveredPq(i)} onMouseLeave={() => setHoveredPq(null)}
                      onClick={() => { setPaqueteSel(p); transicion(() => setVista("reserva")); }}
                      style={{ background: h ? TINTA : CREMA, color: h ? CREMA : TINTA, border: `1.5px solid ${TINTA}`, borderRadius:"2px", padding:"20px 22px", textAlign:"left", cursor:"pointer", transition:"all 0.2s", fontFamily: "inherit", transform: h ? "translate(-3px, -3px)" : "translate(0, 0)", boxShadow: h ? `6px 6px 0 ${TERRACOTA}` : "none" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"10px", alignItems: "baseline" }}>
                        <span style={{ fontSize:"19px", fontFamily: "'Fraunces', serif", fontWeight: 500 }}>{p.nombre}</span>
                        <span style={{ fontSize:"22px", fontFamily: "'Fraunces', serif", fontWeight: 600, whiteSpace: "nowrap", marginLeft: "16px", color: h ? DORADO : TERRACOTA }}>
                          ${(p.precio/1000).toFixed(0)}k
                        </span>
                      </div>
                      <p style={{ fontSize:"14px", lineHeight:1.55, opacity: 0.85 }}>{p.incluye}</p>
                      {h && (
                        <div style={{ marginTop:"12px", fontSize:"11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.2em", textTransform: "uppercase", color: DORADO }}>
                          Reservar →
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ textAlign:"center", fontSize:"20px", color: VERDE, padding:"20px 0 28px", fontStyle:"italic", fontFamily: "'Fraunces', serif" }}>
              {recomendacion.frase_cierre}
            </div>

            <button onClick={reiniciar}
              style={{ width:"100%", background:"transparent", border:`1px dashed ${TINTA}`, color: TINTA, padding:"14px", fontSize:"12px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.2em", textTransform: "uppercase", cursor:"pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { e.target.style.background = TINTA; e.target.style.color = CREMA; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = TINTA; }}>
              Buscar otra experiencia
            </button>
          </div>
        )}

        {/* ─── RESERVA ─── */}
        {vista === "reserva" && paqueteSel && !reservaEnviada && !procesandoPago && (
          <div>
            <button onClick={() => transicion(() => setVista("resultado"))}
              style={{ background:"none", border:"none", color: TINTA, cursor:"pointer", fontSize:"11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom:"28px", padding:0 }}>← Volver</button>

            <div style={{ marginBottom: "32px" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.3em", color: VERDE, textTransform: "uppercase", marginBottom: "12px" }}>
                Tu solicitud
              </div>
              <h2 style={{ fontSize:"44px", fontFamily:"'Fraunces', serif", fontWeight:500, lineHeight: 0.95, marginBottom: "4px", letterSpacing: "-0.02em", color: TINTA }}>
                Ya casi
              </h2>
              <p style={{ fontSize: "17px", color: TINTA, opacity: 0.7, fontStyle: "italic" }}>Completá los datos y listo.</p>
            </div>

            {/* Resumen del paquete */}
            <div style={{ background: CREMA_OSCURO, padding:"20px 22px", marginBottom:"32px", borderLeft: `4px solid ${TERRACOTA}`, position: "relative" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px", letterSpacing: "0.25em", color: VERDE, textTransform: "uppercase", marginBottom: "4px" }}>Reservando</div>
              <div style={{ fontSize:"20px", fontFamily:"'Fraunces', serif", fontWeight: 500, color: TINTA, marginBottom:"2px" }}>{recomendacion?.experiencia?.nombre}</div>
              <div style={{ fontSize:"14px", color: TINTA, opacity: 0.75, marginBottom: "10px", fontStyle: "italic" }}>{paqueteSel.nombre}</div>
              <div style={{ fontSize:"28px", fontFamily: "'Fraunces', serif", fontWeight: 600, color: TERRACOTA }}>
                ${paqueteSel.precio.toLocaleString("es-AR")}
              </div>
            </div>

            <div style={{ display:"flex", flexDirection:"column", gap:"24px" }}>
              {[{ k:"nombre", l:"¿Cómo te llamás?", p:"Tu nombre completo", t:"text" },{ k:"email", l:"Email", p:"tu@email.com", t:"email" },{ k:"telefono", l:"WhatsApp", p:"+54 9 11 xxxx-xxxx", t:"tel" }].map(f => (
                <div key={f.k}>
                  <label style={{ display:"block", fontSize:"11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.2em", color: VERDE, marginBottom:"8px", textTransform:"uppercase" }}>{f.l}</label>
                  <input type={f.t} placeholder={f.p} value={reservaData[f.k]} onChange={e => setReservaData(d => ({ ...d, [f.k]: e.target.value }))} style={inpStyle} />
                </div>
              ))}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
                <div>
                  <label style={{ display:"block", fontSize:"11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.2em", color: VERDE, marginBottom:"8px", textTransform:"uppercase" }}>Fecha</label>
                  <input type="date" value={reservaData.fecha} onChange={e => setReservaData(d => ({ ...d, fecha: e.target.value }))} style={inpStyle} />
                </div>
                <div>
                  <label style={{ display:"block", fontSize:"11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.2em", color: VERDE, marginBottom:"8px", textTransform:"uppercase" }}>Hora</label>
                  <input type="time" value={reservaData.hora} onChange={e => setReservaData(d => ({ ...d, hora: e.target.value }))} style={inpStyle} />
                </div>
              </div>
              <div>
                <label style={{ display:"block", fontSize:"11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.2em", color: VERDE, marginBottom:"8px", textTransform:"uppercase" }}>Nota (opcional)</label>
                <textarea placeholder="Cumpleaños, alergias, preferencias de mesa..." rows={3} value={reservaData.nota} onChange={e => setReservaData(d => ({ ...d, nota: e.target.value }))} style={{ ...inpStyle, resize:"none", fontFamily: "'Cormorant Garamond', Georgia, serif" }} />
              </div>
            </div>

            {/* Pago */}
            <div style={{ marginTop:"32px", padding: "20px", border: `1px dashed ${TINTA}`, borderRadius: "2px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"14px" }}>
                <div style={{ width:"44px", height:"28px", background:"#009ee3", borderRadius:"2px", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:"10px", fontFamily: "'DM Mono', monospace" }}>MP</div>
                <div>
                  <div style={{ fontSize:"15px", fontWeight:500, color: TINTA, fontFamily: "'Fraunces', serif" }}>MercadoPago</div>
                  <div style={{ fontSize:"11px", color: VERDE, fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}>Pago seguro</div>
                </div>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", padding:"12px 0 0", borderTop: `1px solid ${CREMA_OSCURO}`, fontSize:"15px", fontFamily: "'Fraunces', serif", fontWeight: 600 }}>
                <span>Total</span>
                <span style={{ color: TERRACOTA, fontSize: "18px" }}>${paqueteSel.precio.toLocaleString("es-AR")}</span>
              </div>
            </div>

            <button onClick={confirmarReserva}
              disabled={!reservaData.nombre || !reservaData.email || !reservaData.fecha}
              style={{
                width:"100%", marginTop:"20px",
                background: reservaData.nombre && reservaData.email && reservaData.fecha ? TERRACOTA : CREMA_OSCURO,
                color: reservaData.nombre && reservaData.email && reservaData.fecha ? CREMA : "#9a8c70",
                border:"none", borderRadius:"2px", padding:"18px",
                fontSize:"12px", fontFamily: "'DM Mono', monospace", fontWeight:500, letterSpacing: "0.3em", textTransform: "uppercase",
                cursor: reservaData.nombre && reservaData.email && reservaData.fecha ? "pointer" : "not-allowed",
                transition:"all 0.2s",
              }}
              onMouseEnter={e => { if (reservaData.nombre && reservaData.email && reservaData.fecha) { e.target.style.background = TINTA; e.target.style.transform = "translate(-2px,-2px)"; e.target.style.boxShadow = `4px 4px 0 ${TERRACOTA}`; } }}
              onMouseLeave={e => { if (reservaData.nombre && reservaData.email && reservaData.fecha) { e.target.style.background = TERRACOTA; e.target.style.transform = "translate(0,0)"; e.target.style.boxShadow = "none"; } }}>
              Pagar y reservar →
            </button>
            <p style={{ fontSize:"11px", color: VERDE, textAlign:"center", marginTop:"14px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em" }}>Reembolso 100% si el lugar rechaza</p>
          </div>
        )}

        {procesandoPago && (
          <div style={{ textAlign:"center", padding:"100px 0" }}>
            <div style={{ width:"60px", height:"60px", border:`2px solid ${CREMA_OSCURO}`, borderTop:`2px solid ${TERRACOTA}`, borderRadius:"50%", margin:"0 auto 28px", animation:"spin 0.9s linear infinite" }} />
            <h3 style={{ fontSize:"26px", fontFamily:"'Fraunces', serif", fontWeight:400, fontStyle: "italic", marginBottom:"10px", color: TINTA }}>Procesando pago…</h3>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize:"11px", color: VERDE, letterSpacing: "0.2em", textTransform: "uppercase" }}>Conectando con MercadoPago</p>
          </div>
        )}

        {reservaEnviada && (
          <div style={{ textAlign:"center", paddingTop:"20px" }}>
            <div style={{ margin: "0 auto 28px", display: "inline-block", animation: "stampIn 0.8s ease-out" }}>
              <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="45" stroke={TERRACOTA} strokeWidth="2" />
                <circle cx="50" cy="50" r="38" stroke={TERRACOTA} strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
                <path d="M30 52 L44 66 L72 36" stroke={TERRACOTA} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.3em", color: VERDE, textTransform: "uppercase", marginBottom: "14px" }}>
              ✓ Confirmado
            </div>
            <h2 style={{ fontSize:"46px", fontFamily:"'Fraunces', serif", fontWeight:500, marginBottom:"16px", letterSpacing: "-0.02em", color: TINTA, lineHeight: 1 }}>
              <span style={{ fontStyle: "italic", color: TERRACOTA }}>¡Listo!</span>
            </h2>
            <p style={{ fontSize:"17px", color: TINTA, lineHeight:1.6, maxWidth:"380px", margin:"0 auto 32px", fontStyle: "italic", opacity: 0.85 }}>
              <strong style={{ fontStyle: "normal", fontWeight: 600 }}>{recomendacion?.experiencia?.nombre}</strong> ya tiene tu reserva. Te confirmamos a <strong style={{ fontStyle: "normal", fontWeight: 600 }}>{reservaData.email}</strong> en breve.
            </p>

            <div style={{ background: CREMA, border:`1px solid ${TINTA}`, padding:"24px", marginBottom:"32px", textAlign:"left", boxShadow: `4px 4px 0 ${DORADO}` }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.25em", color: VERDE, textTransform: "uppercase", marginBottom: "14px", display: "flex", justifyContent: "space-between" }}>
                <span>Comprobante</span>
                <span style={{ color: TERRACOTA }}>Nº VIV-{String(Date.now()).slice(-6)}</span>
              </div>
              {[["Lugar", recomendacion?.experiencia?.nombre],["Paquete", paqueteSel?.nombre],["Fecha", reservaData.fecha],["Hora", reservaData.hora || "A coordinar"],["Total", `$${paqueteSel?.precio?.toLocaleString("es-AR")}`]].map(([k, v], i, a) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom: i < a.length - 1 ? `1px dashed ${CREMA_OSCURO}` : "none", fontSize:"14px" }}>
                  <span style={{ color: VERDE, fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" }}>{k}</span>
                  <span style={{ color: k === "Total" ? TERRACOTA : TINTA, fontWeight: k === "Total" ? 600 : 400, fontFamily: "'Fraunces', serif", fontSize: k === "Total" ? "17px" : "15px" }}>{v}</span>
                </div>
              ))}
            </div>

            <button onClick={reiniciar}
              style={{ background: TINTA, color: CREMA, border:"none", borderRadius:"2px", padding:"16px 42px", fontSize:"12px", fontFamily: "'DM Mono', monospace", fontWeight:500, cursor:"pointer", letterSpacing: "0.3em", textTransform: "uppercase", transition: "all 0.2s" }}
              onMouseEnter={e => { e.target.style.background = TERRACOTA; e.target.style.transform = "translate(-2px,-2px)"; e.target.style.boxShadow = `4px 4px 0 ${TINTA}`; }}
              onMouseLeave={e => { e.target.style.background = TINTA; e.target.style.transform = "translate(0,0)"; e.target.style.boxShadow = "none"; }}>
              Explorar más
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════════
// VISTA ADMIN
// ═══════════════════════════════════════════════════════════
function VistaAdmin() {
  const [reservas, setReservas] = useState([]);
  const [filtro, setFiltro] = useState("todas");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState("reservas"); // reservas | experiencias

  const cargar = async () => { setLoading(true); setReservas(await getReservas()); setLoading(false); };
  useEffect(() => { cargar(); }, []);

  const borrarTodo = async () => { if (confirm("¿Borrar todas las reservas?")) { await saveReservas([]); cargar(); } };
  const filtradas = filtro === "todas" ? reservas : reservas.filter(r => r.estado === filtro);
  const totalIngresos = reservas.filter(r => r.estado !== "rechazada").reduce((s, r) => s + r.comision, 0);
  const totalBruto = reservas.filter(r => r.estado !== "rechazada").reduce((s, r) => s + r.total, 0);
  const pendientes = reservas.filter(r => r.estado === "pendiente").length;
  const confirmadas = reservas.filter(r => r.estado === "confirmada").length;

  return (
    <>
      <Nav onHome={() => {}} subtitle="Panel admin" />
      <div style={{ maxWidth:"1100px", margin:"0 auto", padding:"40px 24px 60px", position: "relative", zIndex: 2 }}>

        <div style={{ marginBottom:"32px" }}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.3em", color: VERDE, textTransform: "uppercase", marginBottom: "8px" }}>
            Panel de control
          </div>
          <h1 style={{ fontSize:"48px", fontFamily:"'Fraunces', serif", fontWeight: 500, color: TINTA, marginBottom:"6px", letterSpacing:"-0.02em", lineHeight: 1 }}>
            Tu <span style={{ fontStyle: "italic", color: TERRACOTA }}>dashboard</span>
          </h1>
          <p style={{ fontSize:"16px", color: TINTA, opacity: 0.75, fontStyle: "italic" }}>Todas las reservas y tus ganancias en un solo lugar</p>
        </div>

        {/* TABS */}
        <div style={{ display: "flex", gap: "0", marginBottom: "32px", borderBottom: `2px solid ${TINTA}` }}>
          {[{ id: "reservas", label: "📋 Reservas" }, { id: "experiencias", label: "✨ Cargar experiencias" }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ background: tab === t.id ? TINTA : "transparent", color: tab === t.id ? CREMA : TINTA, border: "none", padding: "10px 24px", fontSize: "13px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.15s" }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "experiencias" && <PanelExperiencias />}

        {tab === "reservas" && (<>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:"16px", marginBottom:"40px" }}>
          <StatCard label="Tus ingresos" value={`$${totalIngresos.toLocaleString("es-AR")}`} sub="Comisión acumulada" accent />
          <StatCard label="Facturación bruta" value={`$${totalBruto.toLocaleString("es-AR")}`} sub="Total transaccionado" />
          <StatCard label="Pendientes" value={pendientes} sub="Esperando confirmación" />
          <StatCard label="Confirmadas" value={confirmadas} sub="Listas para disfrutar" />
        </div>

        <div style={{ display:"flex", gap:"8px", marginBottom:"20px", alignItems:"center", flexWrap:"wrap", paddingBottom: "16px", borderBottom: `1px dashed ${TINTA}` }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize:"11px", color: VERDE, letterSpacing: "0.15em", textTransform: "uppercase", marginRight:"8px" }}>Filtrar:</span>
          {[{ v:"todas", l:"Todas" },{ v:"pendiente", l:"Pendientes" },{ v:"confirmada", l:"Confirmadas" },{ v:"rechazada", l:"Rechazadas" }].map(f => (
            <button key={f.v} onClick={() => setFiltro(f.v)}
              style={{ background: filtro === f.v ? TINTA : "transparent", color: filtro === f.v ? CREMA : TINTA, border:`1px solid ${TINTA}`, borderRadius:"2px", padding:"7px 14px", fontSize:"11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", cursor:"pointer", transition:"all 0.15s" }}>
              {f.l}
            </button>
          ))}
          <div style={{ marginLeft:"auto", display:"flex", gap:"6px" }}>
            <button onClick={cargar} style={{ background:"transparent", color: TINTA, border:`1px solid ${TINTA}`, borderRadius:"2px", padding:"7px 14px", fontSize:"11px", fontFamily: "'DM Mono', monospace", cursor:"pointer", letterSpacing: "0.1em", textTransform: "uppercase" }}>↻ Actualizar</button>
            {reservas.length > 0 && <button onClick={borrarTodo} style={{ background:"transparent", color: TERRACOTA, border:`1px solid ${TERRACOTA}`, borderRadius:"2px", padding:"7px 14px", fontSize:"11px", fontFamily: "'DM Mono', monospace", cursor:"pointer", letterSpacing: "0.1em", textTransform: "uppercase" }}>Limpiar demo</button>}
          </div>
        </div>

        {loading && <div style={{ textAlign:"center", padding:"60px 0", color: VERDE, fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase" }}>Cargando…</div>}
        {!loading && reservas.length === 0 && (
          <div style={{ background: CREMA, border:`1px dashed ${TINTA}`, padding:"60px 24px", textAlign:"center" }}>
            <div style={{ margin: "0 auto 20px", opacity: 0.4 }}><Ornamento color={TINTA} size={100} /></div>
            <h3 style={{ fontSize:"24px", fontFamily:"'Fraunces', serif", fontStyle: "italic", fontWeight: 400, color: TINTA, marginBottom:"8px" }}>Todavía no hay reservas</h3>
            <p style={{ fontSize:"14px", color: TINTA, opacity: 0.7 }}>Probá haciendo una reserva desde la vista "Cliente" ↑</p>
          </div>
        )}
        {!loading && filtradas.length === 0 && reservas.length > 0 && (
          <div style={{ padding:"40px 20px", textAlign:"center", color: VERDE, fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Sin reservas con este filtro
          </div>
        )}
        <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
          {filtradas.map(r => <ReservaCard key={r.id} reserva={r} onClick={() => setSelected(r)} admin />)}
        </div>
        </>)}
      </div>
      {selected && <Modal reserva={selected} onClose={() => setSelected(null)} admin onUpdate={cargar} />}
    </>
  );
}

// ═══════════════════════════════════════════════════════════
// PANEL CARGA DE EXPERIENCIAS
// ═══════════════════════════════════════════════════════════
const EMOJIS_OPCIONES = ["🥩","🍸","🎨","⚽","🚢","🎵","🚴","🧘","☕","🍕","🎭","🏄","🍷","🎪","🌮","🎲","🎯","🏇","🎬","🌿"];
const FORM_VACIO = { nombre: "", tipo: "restaurante", barrio: "", emoji: "🍽️", descripcion: "", presupuesto: "medio", ocasion: [], humor: [], grupo: [], paquetes: [{ nombre: "", precio: "", incluye: "", comision: "" }] };

function PanelExperiencias() {
  const [experiencias, setExperiencias] = useState([]);
  const [form, setForm] = useState(FORM_VACIO);
  const [guardando, setGuardando] = useState(false);
  const [guardado, setGuardado] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [expandida, setExpandida] = useState(null);

  const cargar = async () => { setExperiencias(await getExperienciasCustom()); };
  useEffect(() => { cargar(); }, []);

  const inpStyle = { width:"100%", padding:"10px 12px", border:`1.5px solid ${TINTA}`, borderRadius:"2px", fontSize:"14px", fontFamily:"inherit", color: TINTA, background:"transparent", outline:"none", transition:"border-color 0.2s", fontStyle:"italic" };
  const labelStyle = { display:"block", fontSize:"10px", fontFamily:"'DM Mono', monospace", letterSpacing:"0.2em", color: VERDE, marginBottom:"6px", textTransform:"uppercase" };

  const toggleMulti = (campo, valor) => {
    setForm(f => ({ ...f, [campo]: f[campo].includes(valor) ? f[campo].filter(x => x !== valor) : [...f[campo], valor] }));
  };

  const actualizarPaquete = (i, campo, valor) => {
    const nuevos = [...form.paquetes];
    nuevos[i] = { ...nuevos[i], [campo]: valor };
    setForm(f => ({ ...f, paquetes: nuevos }));
  };

  const agregarPaquete = () => setForm(f => ({ ...f, paquetes: [...f.paquetes, { nombre: "", precio: "", incluye: "", comision: "" }] }));
  const eliminarPaquete = (i) => setForm(f => ({ ...f, paquetes: f.paquetes.filter((_, idx) => idx !== i) }));

  const guardar = async () => {
    if (!form.nombre || !form.barrio || !form.descripcion || form.ocasion.length === 0 || form.humor.length === 0 || form.grupo.length === 0) {
      alert("Completá todos los campos y seleccioná al menos una opción en cada categoría.");
      return;
    }
    setGuardando(true);
    const lista = await getExperienciasCustom();
    const nueva = {
      ...form,
      id: editandoId || `custom_${Date.now()}`,
      paquetes: form.paquetes.filter(p => p.nombre && p.precio).map(p => ({ ...p, precio: Number(p.precio), comision: Number(p.comision) || Math.round(Number(p.precio) * 0.15) }))
    };
    let nuevaLista;
    if (editandoId) {
      nuevaLista = lista.map(e => e.id === editandoId ? nueva : e);
    } else {
      nuevaLista = [...lista, nueva];
    }
    await saveExperienciasCustom(nuevaLista);
    setExperiencias(nuevaLista);
    setForm(FORM_VACIO);
    setEditandoId(null);
    setGuardando(false);
    setGuardado(true);
    setTimeout(() => setGuardado(false), 3000);
  };

  const editar = (exp) => {
    setForm({ ...exp, paquetes: exp.paquetes.map(p => ({ ...p, precio: String(p.precio), comision: String(p.comision) })) });
    setEditandoId(exp.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar esta experiencia?")) return;
    const lista = (await getExperienciasCustom()).filter(e => e.id !== id);
    await saveExperienciasCustom(lista);
    setExperiencias(lista);
  };

  const chipStyle = (activo) => ({
    border: `1.5px solid ${activo ? TERRACOTA : TINTA}`, borderRadius: "2px", padding: "5px 10px",
    fontSize: "12px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", cursor: "pointer",
    background: activo ? TERRACOTA : "transparent", color: activo ? CREMA : TINTA, transition: "all 0.15s"
  });

  return (
    <div>
      {/* FORMULARIO */}
      <div style={{ background: CREMA, border: `1px solid ${TINTA}`, padding: "28px", marginBottom: "32px", boxShadow: `4px 4px 0 ${CREMA_OSCURO}` }}>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.3em", color: VERDE, textTransform: "uppercase", marginBottom: "6px" }}>
          {editandoId ? "✏️ Editando experiencia" : "Nueva experiencia"}
        </div>
        <h2 style={{ fontSize: "28px", fontFamily: "'Fraunces', serif", fontWeight: 500, color: TINTA, marginBottom: "24px", letterSpacing: "-0.01em" }}>
          {editandoId ? "Modificá los datos" : "Cargá un lugar nuevo"}
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={labelStyle}>Nombre del lugar</label>
            <input style={inpStyle} placeholder="Ej: La Cabrera" value={form.nombre} onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))} />
          </div>
          <div>
            <label style={labelStyle}>Tipo</label>
            <select style={{ ...inpStyle, fontStyle: "normal" }} value={form.tipo} onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))}>
              <option value="restaurante">Restaurante</option>
              <option value="bar">Bar</option>
              <option value="experiencia">Experiencia</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Barrio</label>
            <input style={inpStyle} placeholder="Ej: Palermo" value={form.barrio} onChange={e => setForm(f => ({ ...f, barrio: e.target.value }))} />
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={labelStyle}>Descripción (la ve el usuario y la usa la IA)</label>
            <textarea style={{ ...inpStyle, resize: "none" }} rows={3} placeholder="Describí el lugar con onda. Esta descripción la usa la IA para recomendar." value={form.descripcion} onChange={e => setForm(f => ({ ...f, descripcion: e.target.value }))} />
          </div>
          <div>
            <label style={labelStyle}>Emoji</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {EMOJIS_OPCIONES.map(em => (
                <button key={em} onClick={() => setForm(f => ({ ...f, emoji: em }))}
                  style={{ ...chipStyle(form.emoji === em), fontSize: "18px", padding: "4px 8px" }}>{em}</button>
              ))}
            </div>
          </div>
          <div>
            <label style={labelStyle}>Presupuesto</label>
            <div style={{ display: "flex", gap: "8px" }}>
              {[{ v: "bajo", l: "Económico" }, { v: "medio", l: "Moderado" }, { v: "alto", l: "Premium" }].map(o => (
                <button key={o.v} onClick={() => setForm(f => ({ ...f, presupuesto: o.v }))} style={chipStyle(form.presupuesto === o.v)}>{o.l}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Tags multi-select */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "24px" }}>
          <div>
            <label style={labelStyle}>Ocasión (múltiple)</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {["pareja","amigos","celebración","negocios","casual","aniversario","cumpleaños"].map(o => (
                <button key={o} onClick={() => toggleMulti("ocasion", o)} style={chipStyle(form.ocasion.includes(o))}>{o}</button>
              ))}
            </div>
          </div>
          <div>
            <label style={labelStyle}>Vibra / Humor (múltiple)</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {["relajado","animado","sofisticado","creativo","adrenalina","especial","romántico","nostálgico","con onda"].map(o => (
                <button key={o} onClick={() => toggleMulti("humor", o)} style={chipStyle(form.humor.includes(o))}>{o}</button>
              ))}
            </div>
          </div>
          <div>
            <label style={labelStyle}>Tamaño de grupo (múltiple)</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {["1","2","4","6"].map(o => (
                <button key={o} onClick={() => toggleMulti("grupo", o)} style={chipStyle(form.grupo.includes(o))}>
                  {o === "1" ? "Solo" : o === "6" ? "5+" : `Hasta ${o}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Paquetes */}
        <div style={{ borderTop: `1px dashed ${TINTA}`, paddingTop: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
            <label style={{ ...labelStyle, marginBottom: 0 }}>Paquetes</label>
            <button onClick={agregarPaquete}
              style={{ background: "transparent", border: `1px solid ${VERDE}`, color: VERDE, padding: "4px 12px", fontSize: "11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
              + Agregar paquete
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {form.paquetes.map((p, i) => (
              <div key={i} style={{ background: CREMA_OSCURO, padding: "16px", border: `1px solid rgba(26,37,32,0.15)`, position: "relative" }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", color: VERDE, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "10px" }}>
                  Paquete {i + 1}
                  {form.paquetes.length > 1 && (
                    <button onClick={() => eliminarPaquete(i)}
                      style={{ float: "right", background: "none", border: "none", color: TERRACOTA, cursor: "pointer", fontSize: "12px", fontFamily: "'DM Mono', monospace" }}>
                      ✕ Eliminar
                    </button>
                  )}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "10px", marginBottom: "10px" }}>
                  <div>
                    <label style={labelStyle}>Nombre del paquete</label>
                    <input style={inpStyle} placeholder="Ej: Cena para 2" value={p.nombre} onChange={e => actualizarPaquete(i, "nombre", e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Precio total (ARS)</label>
                    <input style={inpStyle} type="number" placeholder="180000" value={p.precio} onChange={e => actualizarPaquete(i, "precio", e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Tu comisión (ARS)</label>
                    <input style={inpStyle} type="number" placeholder="27000" value={p.comision} onChange={e => actualizarPaquete(i, "comision", e.target.value)} />
                    {p.precio && <div style={{ fontSize: "10px", color: VERDE, marginTop: "4px", fontFamily: "'DM Mono', monospace" }}>
                      ≈ {Math.round((Number(p.comision) / Number(p.precio)) * 100) || 15}% del total
                    </div>}
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>¿Qué incluye?</label>
                  <input style={inpStyle} placeholder="Ej: Entrada + principal + postre + botella de vino" value={p.incluye} onChange={e => actualizarPaquete(i, "incluye", e.target.value)} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Guardar */}
        <div style={{ marginTop: "24px", display: "flex", gap: "12px", alignItems: "center" }}>
          <button onClick={guardar} disabled={guardando}
            style={{ background: guardado ? VERDE : TERRACOTA, color: CREMA, border: "none", borderRadius: "2px", padding: "14px 32px", fontSize: "12px", fontFamily: "'DM Mono', monospace", fontWeight: 500, letterSpacing: "0.25em", textTransform: "uppercase", cursor: guardando ? "wait" : "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { if (!guardando) { e.target.style.background = TINTA; e.target.style.transform = "translate(-2px,-2px)"; e.target.style.boxShadow = `4px 4px 0 ${TERRACOTA}`; }}}
            onMouseLeave={e => { e.target.style.background = guardado ? VERDE : TERRACOTA; e.target.style.transform = "translate(0,0)"; e.target.style.boxShadow = "none"; }}>
            {guardando ? "Guardando..." : guardado ? "✓ Guardado" : editandoId ? "Actualizar experiencia" : "Guardar experiencia →"}
          </button>
          {editandoId && (
            <button onClick={() => { setForm(FORM_VACIO); setEditandoId(null); }}
              style={{ background: "transparent", border: `1px dashed ${TINTA}`, color: TINTA, padding: "14px 20px", fontSize: "12px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer" }}>
              Cancelar edición
            </button>
          )}
          {guardado && <span style={{ fontSize: "13px", color: VERDE, fontStyle: "italic" }}>¡Experiencia disponible en la app!</span>}
        </div>
      </div>

      {/* LISTA DE EXPERIENCIAS CARGADAS */}
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px", paddingBottom: "12px", borderBottom: `1px dashed ${TINTA}` }}>
          <h3 style={{ fontSize: "14px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.2em", textTransform: "uppercase", color: TINTA }}>
            Experiencias cargadas ({experiencias.length})
          </h3>
        </div>

        {experiencias.length === 0 && (
          <div style={{ border: `1px dashed ${TINTA}`, padding: "40px 24px", textAlign: "center" }}>
            <div style={{ fontSize: "36px", marginBottom: "12px", opacity: 0.4 }}>🏙️</div>
            <p style={{ fontSize: "16px", fontStyle: "italic", color: TINTA, opacity: 0.7 }}>Todavía no cargaste ninguna experiencia real</p>
            <p style={{ fontSize: "13px", color: VERDE, marginTop: "6px" }}>Las que cargues acá se suman al catálogo de la IA automáticamente</p>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {experiencias.map(exp => (
            <div key={exp.id} style={{ background: CREMA, border: `1px solid ${TINTA}`, overflow: "hidden" }}>
              <div style={{ padding: "18px 20px", display: "flex", alignItems: "center", gap: "16px", cursor: "pointer" }}
                onClick={() => setExpandida(expandida === exp.id ? null : exp.id)}>
                <span style={{ fontSize: "32px" }}>{exp.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "18px", fontFamily: "'Fraunces', serif", fontWeight: 500, color: TINTA }}>{exp.nombre}</div>
                  <div style={{ fontSize: "12px", fontFamily: "'DM Mono', monospace", color: VERDE, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "2px" }}>
                    {TIPOS_LABEL[exp.tipo]} · {exp.barrio} · {exp.paquetes.length} paquete{exp.paquetes.length !== 1 ? "s" : ""}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={e => { e.stopPropagation(); editar(exp); }}
                    style={{ background: "transparent", border: `1px solid ${TINTA}`, color: TINTA, padding: "6px 14px", fontSize: "11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
                    Editar
                  </button>
                  <button onClick={e => { e.stopPropagation(); eliminar(exp.id); }}
                    style={{ background: "transparent", border: `1px solid ${TERRACOTA}`, color: TERRACOTA, padding: "6px 14px", fontSize: "11px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
                    Eliminar
                  </button>
                </div>
              </div>
              {expandida === exp.id && (
                <div style={{ padding: "0 20px 18px", borderTop: `1px dashed rgba(26,37,32,0.2)` }}>
                  <p style={{ fontSize: "14px", color: TINTA, fontStyle: "italic", margin: "14px 0 12px", opacity: 0.85 }}>{exp.descripcion}</p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
                    {[...exp.ocasion, ...exp.humor].map(tag => (
                      <span key={tag} style={{ border: `1px solid ${VERDE}`, color: VERDE, padding: "3px 8px", fontSize: "11px", fontFamily: "'DM Mono', monospace", borderRadius: "2px" }}>{tag}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {exp.paquetes.map((p, i) => (
                      <div key={i} style={{ background: CREMA_OSCURO, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <div style={{ fontSize: "15px", fontFamily: "'Fraunces', serif", fontWeight: 500 }}>{p.nombre}</div>
                          <div style={{ fontSize: "12px", color: TINTA, opacity: 0.7, marginTop: "2px" }}>{p.incluye}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: "17px", fontFamily: "'Fraunces', serif", fontWeight: 600, color: TERRACOTA }}>${(p.precio/1000).toFixed(0)}k</div>
                          <div style={{ fontSize: "10px", color: VERDE, fontFamily: "'DM Mono', monospace" }}>comisión ${(p.comision/1000).toFixed(0)}k</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{ background: accent ? TINTA : CREMA, color: accent ? CREMA : TINTA, border: `1px solid ${TINTA}`, padding:"20px 22px", position: "relative", boxShadow: accent ? `4px 4px 0 ${TERRACOTA}` : `4px 4px 0 ${CREMA_OSCURO}` }}>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize:"10px", color: accent ? DORADO : VERDE, letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"10px" }}>{label}</div>
      <div style={{ fontSize:"30px", fontFamily:"'Fraunces', serif", fontWeight:600, marginBottom:"4px", letterSpacing: "-0.01em" }}>{value}</div>
      <div style={{ fontSize:"12px", opacity: 0.7, fontStyle: "italic" }}>{sub}</div>
    </div>
  );
}

function ReservaCard({ reserva, onClick, admin }) {
  const estados = {
    pendiente: { color: DORADO, label: "Pendiente" },
    confirmada: { color: VERDE, label: "Confirmada" },
    rechazada: { color: "#a0302d", label: "Rechazada" }
  };
  const e = estados[reserva.estado];
  return (
    <div onClick={onClick} style={{ background: CREMA, border:`1px solid ${TINTA}`, padding:"20px 22px", cursor:"pointer", transition:"all 0.15s", display:"flex", alignItems:"center", gap:"20px" }}
      onMouseEnter={e2 => { e2.currentTarget.style.transform = "translate(-2px, -2px)"; e2.currentTarget.style.boxShadow = `4px 4px 0 ${TERRACOTA}`; }}
      onMouseLeave={e2 => { e2.currentTarget.style.transform = "translate(0,0)"; e2.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ fontSize:"36px" }}>{reserva.experienciaEmoji}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"4px", flexWrap:"wrap" }}>
          <span style={{ fontSize:"18px", fontFamily:"'Fraunces', serif", fontWeight:500, color: TINTA }}>{reserva.experienciaNombre}</span>
          <span style={{ fontSize:"10px", color: VERDE, fontFamily:"'DM Mono', monospace", letterSpacing: "0.1em" }}>{reserva.id}</span>
        </div>
        <div style={{ fontSize:"14px", color: TINTA, opacity: 0.85, fontStyle: "italic" }}>{reserva.cliente} · {reserva.paquete}</div>
        <div style={{ fontSize:"11px", color: VERDE, fontFamily:"'DM Mono', monospace", letterSpacing: "0.1em", marginTop:"4px", textTransform: "uppercase" }}>
          {reserva.fecha} {reserva.hora && `· ${reserva.hora}`}
        </div>
      </div>
      <div style={{ textAlign:"right" }}>
        <div style={{ border: `1px solid ${e.color}`, color: e.color, padding:"3px 10px", fontSize:"10px", fontFamily:"'DM Mono', monospace", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom:"8px", whiteSpace:"nowrap" }}>{e.label}</div>
        {admin ? (
          <div>
            <div style={{ fontSize:"18px", fontFamily:"'Fraunces', serif", fontWeight:600, color: TERRACOTA }}>+${reserva.comision.toLocaleString("es-AR")}</div>
            <div style={{ fontSize:"10px", color: TINTA, opacity: 0.6, fontFamily:"'DM Mono', monospace" }}>de ${reserva.total.toLocaleString("es-AR")}</div>
          </div>
        ) : (
          <div style={{ fontSize:"18px", fontFamily:"'Fraunces', serif", fontWeight:600, color: VERDE }}>${reserva.pagoRestaurante.toLocaleString("es-AR")}</div>
        )}
      </div>
    </div>
  );
}

function Modal({ reserva, onClose, admin, onUpdate }) {
  const [working, setWorking] = useState(false);
  const actualizar = async (nuevoEstado) => {
    setWorking(true);
    const reservas = await getReservas();
    const idx = reservas.findIndex(r => r.id === reserva.id);
    if (idx >= 0) { reservas[idx].estado = nuevoEstado; await saveReservas(reservas); }
    setWorking(false); onUpdate(); onClose();
  };

  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(26,37,32,0.75)", backdropFilter:"blur(4px)", display:"flex", alignItems:"center", justifyContent:"center", padding:"20px", zIndex:200 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: CREMA, border: `1px solid ${TINTA}`, maxWidth:"560px", width:"100%", maxHeight:"90vh", overflowY:"auto", boxShadow: `8px 8px 0 ${TERRACOTA}` }}>
        <div style={{ padding:"24px 28px 0", display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div style={{ fontSize:"48px" }}>{reserva.experienciaEmoji}</div>
          <button onClick={onClose} style={{ background:"transparent", border:`1px solid ${TINTA}`, width:"36px", height:"36px", cursor:"pointer", fontSize:"14px", color: TINTA, fontFamily: "'DM Mono', monospace" }}>✕</button>
        </div>
        <div style={{ padding:"16px 28px 28px" }}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize:"10px", color: VERDE, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom:"6px" }}>{reserva.id}</div>
          <h2 style={{ fontSize:"32px", fontFamily:"'Fraunces', serif", fontWeight: 500, color: TINTA, marginBottom:"2px", letterSpacing: "-0.01em", lineHeight: 1.05 }}>{reserva.experienciaNombre}</h2>
          <p style={{ fontSize:"14px", color: VERDE, marginBottom:"24px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}>{reserva.experienciaBarrio}</p>

          <Section title="Paquete"><Row k="Tipo" v={reserva.paquete} /><Row k="Incluye" v={reserva.incluye} small /></Section>
          <Section title="Cliente"><Row k="Nombre" v={reserva.cliente} /><Row k="Email" v={reserva.email} /><Row k="WhatsApp" v={reserva.telefono || "—"} /></Section>
          <Section title="Reserva"><Row k="Fecha" v={reserva.fecha} /><Row k="Hora" v={reserva.hora || "A coordinar"} />{reserva.nota && <Row k="Nota" v={reserva.nota} small />}</Section>
          <Section title="Dinero">
            <Row k="Total cobrado" v={`$${reserva.total.toLocaleString("es-AR")}`} />
            <Row k="Pago al restaurante" v={`$${reserva.pagoRestaurante.toLocaleString("es-AR")}`} />
            <Row k="Tu comisión" v={`$${reserva.comision.toLocaleString("es-AR")}`} highlight />
            <Row k="Pago" v="✓ Procesado" />
          </Section>

          {admin && reserva.estado === "pendiente" && (
            <div style={{ display:"flex", gap:"10px", marginTop:"24px" }}>
              <button disabled={working} onClick={() => actualizar("confirmada")}
                style={{ flex:1, background: VERDE, color: CREMA, border:"none", borderRadius:"2px", padding:"14px", fontSize:"11px", fontFamily: "'DM Mono', monospace", fontWeight:500, cursor:working?"wait":"pointer", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                ✓ Confirmar
              </button>
              <button disabled={working} onClick={() => actualizar("rechazada")}
                style={{ flex:1, background:"transparent", color:"#a0302d", border:`1px solid #a0302d`, borderRadius:"2px", padding:"14px", fontSize:"11px", fontFamily: "'DM Mono', monospace", fontWeight:500, cursor:working?"wait":"pointer", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                ✕ Rechazar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ borderTop: `1px dashed ${TINTA}`, padding:"16px 0 14px" }}>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize:"10px", color: VERDE, letterSpacing: "0.25em", textTransform: "uppercase", marginBottom:"10px" }}>— {title}</div>
      {children}
    </div>
  );
}
function Row({ k, v, small, highlight }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", gap:"16px", padding:"5px 0", fontSize: small ? "13px" : "14px" }}>
      <span style={{ color: TINTA, opacity: 0.65, flexShrink:0, fontStyle: "italic" }}>{k}</span>
      <span style={{ color: highlight ? TERRACOTA : TINTA, fontWeight: highlight ? 600 : 400, textAlign:"right", fontFamily: highlight ? "'Fraunces', serif" : "inherit" }}>{v}</span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// VISTA RESTAURANTE
// ═══════════════════════════════════════════════════════════
function VistaRestaurante() {
  const [reservas, setReservas] = useState([]);
  const [restauranteId, setRestauranteId] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const cargar = async () => { setLoading(true); setReservas(await getReservas()); setLoading(false); };
  useEffect(() => { cargar(); }, []);

  const misReservas = reservas.filter(r => r.experienciaId === restauranteId);
  const pendientes = misReservas.filter(r => r.estado === "pendiente");
  const confirmadas = misReservas.filter(r => r.estado === "confirmada");
  const totalCobrar = misReservas.filter(r => r.estado !== "rechazada").reduce((s, r) => s + r.pagoRestaurante, 0);
  const restActual = EXPERIENCIAS.find(e => e.id === restauranteId);

  return (
    <>
      <Nav onHome={() => {}} subtitle="Panel partner" />
      <div style={{ maxWidth:"1050px", margin:"0 auto", padding:"40px 24px 60px", position: "relative", zIndex: 2 }}>

        <div style={{ marginBottom:"24px" }}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.3em", color: VERDE, textTransform: "uppercase", marginBottom: "8px" }}>Partner panel</div>
          <h1 style={{ fontSize:"42px", fontFamily:"'Fraunces', serif", fontWeight:500, color: TINTA, marginBottom:"6px", letterSpacing: "-0.02em", lineHeight: 1 }}>
            Hola, <span style={{ fontStyle: "italic", color: TERRACOTA }}>{restActual?.nombre}</span>
          </h1>
          <p style={{ fontSize:"15px", color: TINTA, opacity: 0.75, fontStyle: "italic" }}>Gestioná las reservas que llegan por Vivila</p>
        </div>

        <div style={{ background: CREMA, border: `1px dashed ${DORADO}`, padding:"12px 18px", marginBottom:"32px", display:"flex", alignItems:"center", gap:"14px", flexWrap:"wrap" }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", color: DORADO, letterSpacing: "0.2em", textTransform: "uppercase" }}>◉ Demo</span>
          <span style={{ fontSize:"13px", color: TINTA, fontStyle: "italic" }}>Simulá ser otro partner:</span>
          <select value={restauranteId} onChange={e => setRestauranteId(Number(e.target.value))}
            style={{ background:"transparent", border:`1px solid ${TINTA}`, borderRadius:"2px", padding:"6px 12px", fontSize:"13px", color: TINTA, cursor:"pointer", fontFamily: "inherit" }}>
            {EXPERIENCIAS.map(e => <option key={e.id} value={e.id}>{e.emoji} {e.nombre}</option>)}
          </select>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:"16px", marginBottom:"32px" }}>
          <StatCard label="Total a cobrar" value={`$${totalCobrar.toLocaleString("es-AR")}`} sub="Reservas no rechazadas" accent />
          <StatCard label="Por confirmar" value={pendientes.length} sub="Requieren tu acción" />
          <StatCard label="Confirmadas" value={confirmadas.length} sub="Listas" />
        </div>

        {pendientes.length > 0 && (
          <div style={{ background: CREMA, border:`2px solid ${DORADO}`, padding:"16px 20px", marginBottom:"24px", display:"flex", alignItems:"center", gap:"14px", position: "relative" }}>
            <div style={{ fontSize:"28px" }}>❋</div>
            <div>
              <div style={{ fontSize:"16px", fontFamily: "'Fraunces', serif", fontWeight:500, color: TINTA }}>
                Tenés {pendientes.length} {pendientes.length === 1 ? "reserva pendiente" : "reservas pendientes"}
              </div>
              <div style={{ fontSize:"12px", color: VERDE, fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "4px" }}>Confirmalas abajo</div>
            </div>
          </div>
        )}

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px", paddingBottom: "12px", borderBottom: `1px dashed ${TINTA}` }}>
          <h2 style={{ fontSize:"14px", fontFamily: "'DM Mono', monospace", fontWeight:500, color: TINTA, letterSpacing: "0.2em", textTransform: "uppercase" }}>Reservas entrantes</h2>
          <button onClick={cargar} style={{ background:"transparent", color: TINTA, border:`1px solid ${TINTA}`, borderRadius:"2px", padding:"6px 14px", fontSize:"11px", fontFamily: "'DM Mono', monospace", cursor:"pointer", letterSpacing: "0.1em", textTransform: "uppercase" }}>↻ Actualizar</button>
        </div>

        {loading && <div style={{ textAlign:"center", padding:"60px 0", color: VERDE, fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase" }}>Cargando…</div>}
        {!loading && misReservas.length === 0 && (
          <div style={{ background: CREMA, border:`1px dashed ${TINTA}`, padding:"60px 20px", textAlign:"center" }}>
            <div style={{ margin: "0 auto 20px", opacity: 0.4 }}><Ornamento color={TINTA} size={100} /></div>
            <h3 style={{ fontSize:"22px", fontFamily:"'Fraunces', serif", fontStyle: "italic", fontWeight: 400, color: TINTA, marginBottom:"8px" }}>Sin reservas para <em>{restActual?.nombre}</em></h3>
            <p style={{ fontSize:"13px", color: TINTA, opacity: 0.7 }}>Hacé una desde la vista "Cliente" para verla acá</p>
          </div>
        )}
        <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
          {misReservas.map(r => <ReservaCard key={r.id} reserva={r} onClick={() => setSelected(r)} />)}
        </div>
      </div>
      {selected && <Modal reserva={selected} onClose={() => setSelected(null)} admin onUpdate={cargar} />}
    </>
  );
}
