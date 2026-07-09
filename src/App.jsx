import React, { useState, useMemo } from "react";
import eowamu from "./assets/eowamu.png";
import nightmare from "./assets/nightmare.png";
import armored from "./assets/armored.png";
import foliage from "./assets/foliage.png";
import bloodyraptor from "./assets/bloodyraptor.png";
import stego from "./assets/stego.png";
import runestag from "./assets/runestag.png";

const IMG = { eowamu, nightmare, armored, foliage, bloodyraptor, stego, runestag };

/* ─────────────────────────────────────────────────────────────
   DATI CREATURE — sostituibili con import da CSV
   ───────────────────────────────────────────────────────────── */
const CREATURE = [
  { id: "stego",   nome: "Bloody Stegosauro",          tier: "Standard", img: "stego",        str: 500,  dex: 160, int: 325, hits: 600,  mana: 400, armatura: 0, danno: 0, elem: 0 },
  { id: "raptor",  nome: "Bloody Raptor",              tier: "Standard", img: "bloodyraptor", str: 500,  dex: 160, int: 325, hits: 600,  mana: 400, armatura: 0, danno: 0, elem: 0 },
  { id: "foliage", nome: "Foliage Raptor",             tier: "Pro",      img: "foliage",      str: 1410, dex: 270, int: 325, hits: 1200, mana: 600, armatura: 0, danno: 0, elem: 0 },
  { id: "corazz",  nome: "Dinosauro Corazzato Bloody", tier: "Pro",      img: "armored",      str: 1410, dex: 270, int: 325, hits: 1200, mana: 600, armatura: 0, danno: 0, elem: 0 },
  { id: "nightm",  nome: "Nightmare",                  tier: "Epico",    img: "nightmare",    str: 1410, dex: 270, int: 400, hits: 1200, mana: 800, armatura: 0, danno: 0, elem: 0 },
  { id: "eowamu",  nome: "Eowamu",                     tier: "Epico",    img: "eowamu",       str: 1410, dex: 270, int: 400, hits: 1200, mana: 800, armatura: 0, danno: 0, elem: 0 },
  { id: "runestag",nome: "Runestag",                   tier: "Epico",    img: "runestag",     str: 1259, dex: 235, int: 309, hits: 474,  mana: 60,  armatura: 5, danno: 0, elem: 0 },
];

const PIETRE = [
  { id: "dia3", nome: "Diamante del Mito",       slot: 3, colore: "#e2ecf2", bordo: "#aebfca", buff: { str: 120 } },
  { id: "dia2", nome: "Diamante Leggendario",    slot: 2, colore: "#cdd9e2", bordo: "#9aacb8", buff: { str: 80 } },
  { id: "dia1", nome: "Diamante Antico",         slot: 1, colore: "#aec3cf", bordo: "#849aa8", buff: { str: 40 } },
  { id: "sme3", nome: "Smeraldo del Mito",       slot: 3, colore: "#1f7a45", bordo: "#0f5c30", buff: { dex: 120 } },
  { id: "sme2", nome: "Smeraldo Leggendario",    slot: 2, colore: "#3fa060", bordo: "#2a7a48", buff: { dex: 80 } },
  { id: "sme1", nome: "Smeraldo Antico",         slot: 1, colore: "#8fc79f", bordo: "#5fa070", buff: { dex: 40 } },
  { id: "rub3", nome: "Rubino del Mito",         slot: 3, colore: "#9e1616", bordo: "#6e1010", buff: { armatura: 600 } },
  { id: "rub2", nome: "Rubino Leggendario",      slot: 2, colore: "#bf2626", bordo: "#8c1a1a", buff: { armatura: 400 } },
  { id: "rub1", nome: "Rubino Antico",           slot: 1, colore: "#bd669e", bordo: "#954878", buff: { armatura: 200 } },
  { id: "tor3", nome: "Tormalina del Mito",      slot: 3, colore: "#cf9c15", bordo: "#a3780a", buff: { elem: 30 } },
  { id: "tor2", nome: "Tormalina Leggendaria",   slot: 2, colore: "#d5b446", bordo: "#a4882a", buff: { elem: 20 } },
  { id: "tor1", nome: "Tormalina Antica",        slot: 1, colore: "#c4cb8b", bordo: "#969c5d", buff: { elem: 10 } },
  { id: "ame3", nome: "Ametista del Mito",       slot: 3, colore: "#772cad", bordo: "#531d7d", buff: { danno: 30, hits: 900 } },
  { id: "ame2", nome: "Ametista Leggendaria",    slot: 2, colore: "#964bcd", bordo: "#6c359d", buff: { danno: 20, hits: 600 } },
  { id: "ame1", nome: "Ametista Antica",         slot: 1, colore: "#b480d9", bordo: "#875cad", buff: { danno: 10, hits: 200 } },
];

/* Grado leggibile per ogni pietra (dedotto dal nome) */
const GRADO = { 1: "Antica", 2: "Leggendaria", 3: "del Mito" };
const CREDITI = { 1: 100, 2: 200, 3: 300 };
PIETRE.forEach((p) => { p.grado = GRADO[p.slot]; p.crediti = CREDITI[p.slot]; });

/* Raggruppamento in famiglie, ordinate per potenza crescente (Antica → Mito) */
const FAMIGLIE = [
  { nome: "Diamante",  prefix: "dia" },
  { nome: "Smeraldo",  prefix: "sme" },
  { nome: "Rubino",    prefix: "rub" },
  { nome: "Tormalina", prefix: "tor" },
  { nome: "Ametista",  prefix: "ame" },
];
const PIETRE_FAMIGLIE = FAMIGLIE.map((f) => ({
  nome: f.nome,
  pietre: PIETRE.filter((p) => p.id.startsWith(f.prefix)).sort((a, b) => a.slot - b.slot),
}));

const STAT_LABEL = {
  str: "STR", dex: "DEX", int: "INT", hits: "Hits", mana: "Mana",
  armatura: "Armatura", danno: "Danno", elem: "Resist. Elem.",
};
const STAT_KEYS = ["str", "dex", "int", "hits", "mana", "armatura", "danno", "elem"];
const RADAR_KEYS = ["str", "dex", "int", "hits", "mana", "armatura"];
const TIER_COL = { Standard: "#6d7f92", Pro: "#5f86b8", Epico: "#8a6fb0" };

/* Colore per statistica — usato in tabella stat, radar, colonne tabella */
const STAT_COL = {
  str: "#d9694e",      // rosso mattone — forza
  dex: "#5fb87a",      // verde — destrezza
  int: "#5f9fe0",      // blu — intelligenza
  hits: "#c76b8e",     // rosa/magenta — vita
  mana: "#7f8fd8",     // indaco — mana
  armatura: "#c9a24b", // oro — armatura
  danno: "#b06fc0",    // viola — danno
  elem: "#4fb0b8",     // turchese — resistenza elementale
};
const RADAR_MAX = { str: 2000, dex: 400, int: 500, hits: 2400, mana: 900, armatura: 800 };

function buffStr(buff) {
  return Object.entries(buff).map(([k, v]) => `+${v} ${STAT_LABEL[k]}`).join(" · ");
}

/* Colore primario di una pietra = colore della prima stat che potenzia */
function pietraCol(buff) {
  const first = Object.keys(buff)[0];
  return STAT_COL[first] || ACCENT;
}

/* Iconcina monetina */
function Coin() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" style={{ marginRight: 3, verticalAlign: "-1px" }}>
      <circle cx="6" cy="6" r="5" fill="#d8b24a" stroke="#a8842c" strokeWidth="1" />
      <circle cx="6" cy="6" r="2.6" fill="none" stroke="#a8842c" strokeWidth="0.8" />
    </svg>
  );
}

/* ── Radar chart in SVG puro (base vs build) ── */
function RadarChart({ base, finali }) {
  const size = 260, cx = size / 2, cy = size / 2, R = 92;
  const n = RADAR_KEYS.length;
  const angle = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const pt = (i, r) => [cx + Math.cos(angle(i)) * R * r, cy + Math.sin(angle(i)) * R * r];
  const polygon = (obj) =>
    RADAR_KEYS.map((k, i) => {
      const r = Math.min(1, (obj[k] || 0) / RADAR_MAX[k]);
      return pt(i, r).join(",");
    }).join(" ");
  const rings = [0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%" role="img"
      aria-label="Grafico radar delle statistiche">
      {rings.map((rr, ri) => (
        <polygon key={ri}
          points={RADAR_KEYS.map((_, i) => pt(i, rr).join(",")).join(" ")}
          fill="none" stroke={LINE} strokeWidth="1" />
      ))}
      {RADAR_KEYS.map((k, i) => {
        const [x, y] = pt(i, 1);
        const [lx, ly] = pt(i, 1.18);
        return (
          <g key={k}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke={LINE} strokeWidth="1" />
            <text x={lx} y={ly} fill={STAT_COL[k]} fontSize="10.5"
              textAnchor="middle" dominantBaseline="middle"
              fontFamily="'Cinzel', Georgia, serif" style={{ letterSpacing: 0.5 }}>
              {STAT_LABEL[k]}
            </text>
          </g>
        );
      })}
      <polygon points={polygon(base)} fill={`${SLATE_HL}33`} stroke={INK_DIM}
        strokeWidth="1.5" strokeDasharray="4 3" />
      <polygon points={polygon(finali)} fill={`${ACCENT}44`} stroke={ACCENT}
        strokeWidth="2" />
      {RADAR_KEYS.map((k, i) => {
        const r = Math.min(1, (finali[k] || 0) / RADAR_MAX[k]);
        const [x, y] = pt(i, r);
        return <circle key={k} cx={x} cy={y} r="3.2" fill={STAT_COL[k]} stroke="#0e1116" strokeWidth="0.8" />;
      })}
    </svg>
  );
}

export default function App() {
  const [page, setPage] = useState("config");
  const [creaturaId, setCreaturaId] = useState("runestag");
  const [slotTotali, setSlotTotali] = useState(5);
  const [incastonate, setIncastonate] = useState([]);

  const creatura = CREATURE.find((c) => c.id === creaturaId);
  const BONDING_SLOT = 1; // uno slot sempre occupato dalla bonding stone
  const slotPietre = useMemo(
    () => incastonate.reduce((s, id) => s + PIETRE.find((p) => p.id === id).slot, 0),
    [incastonate]
  );
  const slotUsati = slotPietre + BONDING_SLOT;
  const slotLiberi = slotTotali - slotUsati;

  const creditiTotali = useMemo(
    () => incastonate.reduce((s, id) => s + PIETRE.find((p) => p.id === id).crediti, 0),
    [incastonate]
  );

  const finali = useMemo(() => {
    const out = { ...creatura };
    for (const id of incastonate) {
      const b = PIETRE.find((p) => p.id === id).buff;
      for (const k in b) out[k] = (out[k] || 0) + b[k];
    }
    return out;
  }, [creatura, incastonate]);

  const aggiungi = (p) => { if (p.slot <= slotLiberi) setIncastonate((x) => [...x, p.id]); };
  const rimuovi = (idx) => setIncastonate((x) => x.filter((_, i) => i !== idx));
  const reset = () => setIncastonate([]);
  const cambiaCreatura = (id) => { setCreaturaId(id); setIncastonate([]); };

  return (
    <div style={S.page}>
      <style>{CSS}</style>

      <header style={S.header}>
        <div style={S.eyebrow}>UO Italia Reborn · Calvario dei Caduti</div>
        <h1 style={S.h1}>Forgia della Cavalcatura</h1>
        <p style={S.sub}>Incastona le pietre, osserva la build, poi bonda la bestia.</p>
      </header>


      {page === "config" ? (
        <div style={S.configWrap}>
          {/* RIGA ALTA: immagine | radar | statistiche */}
          <div style={S.topRow} className="top-row">
            {/* immagine creatura */}
            <div style={{ ...S.panel, ...S.cellImg }}>
              <span style={{ ...S.tierBadge, background: TIER_COL[creatura.tier] }}>{creatura.tier}</span>
              <div style={S.portraitInner}>
                <img src={IMG[creatura.img]} alt={creatura.nome} style={S.portraitImg} />
              </div>
              <div style={S.portraitName}>{creatura.nome}</div>
            </div>

            {/* radar */}
            <div style={{ ...S.panel, ...S.cellRadar }}>
              <label style={S.fieldLabel}>Profilo</label>
              <div style={S.radarWrap}>
                <RadarChart base={creatura} finali={finali} />
              </div>
              <div style={S.legend}>
                <span style={S.legendItem}>
                  <span style={{ ...S.legendSwatch, background: "transparent", border: `1.5px dashed ${INK_DIM}` }} />
                  Base
                </span>
                <span style={S.legendItem}>
                  <span style={{ ...S.legendSwatch, background: `${ACCENT}55`, border: `2px solid ${ACCENT}` }} />
                  Pietre
                </span>
              </div>
            </div>

            {/* statistiche */}
            <div style={{ ...S.panel, ...S.cellStat }}>
              <div style={S.panelHead2}>
                <label style={S.fieldLabel}>Statistiche</label>
                <div style={S.slotInline}>
                  <button style={S.stepBtn} onClick={() => setSlotTotali((n) => Math.max(slotUsati, n - 1))}>−</button>
                  <span style={S.slotInlineVal}>{slotUsati}/{slotTotali} slot</span>
                  <button style={S.stepBtn} onClick={() => setSlotTotali((n) => Math.min(20, n + 1))}>+</button>
                </div>
              </div>
              <div style={S.slotDots}>
                {Array.from({ length: slotTotali }).map((_, i) => {
                  let bg = "transparent", bd = ACCENT, title = "Slot libero";
                  if (i < BONDING_SLOT) { bg = SLOT_BOND; bd = SLOT_BOND; title = "Bonding stone (fisso)"; }
                  else if (i < slotUsati) { bg = ACCENT; title = "Pietra incastonata"; }
                  return <span key={i} title={title} style={{ ...S.slotDot, background: bg, borderColor: bd }} />;
                })}
              </div>
              <div style={S.statTable}>
                {STAT_KEYS.map((k) => {
                  const base = creatura[k], fin = finali[k], diff = fin - base;
                  return (
                    <div key={k} style={S.statRow}>
                      <span style={{ ...S.statName, color: STAT_COL[k] }}>{STAT_LABEL[k]}</span>
                      <span style={S.statBase}>{base}</span>
                      <span style={S.statArrow}>→</span>
                      <span style={S.statFin}>{fin}</span>
                      {diff !== 0 && <span style={S.statDiff}>+{diff}</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGA MEDIA: selezione pietre — colonne per famiglia, dal basso potere al mito */}
          <section style={S.panel}>
            <div style={S.panelHead}>
              <label style={S.fieldLabel}>Selezione pietre</label>
              <button style={S.resetBtn} onClick={reset}><span style={S.resetIcon}>⟲</span> Svuota</button>
            </div>
            <div style={S.pietreCols}>
              {PIETRE_FAMIGLIE.map((fam) => (
                <div key={fam.nome} style={S.pietraCol}>
                  <div style={S.pietraColHead}>{fam.nome}</div>
                  {fam.pietre.map((p) => {
                    const dis = p.slot > slotLiberi;
                    return (
                      <button key={p.id} onClick={() => aggiungi(p)} disabled={dis}
                        style={{ ...S.pietra, opacity: dis ? 0.35 : 1, cursor: dis ? "not-allowed" : "pointer" }}
                        className="pietra">
                        <span style={S.pietraTop}>
                          <span style={{ ...S.gem, background: p.colore, borderColor: p.bordo }} />
                          <span style={S.pietraInfo}>
                            <span style={S.pietraNome}>{p.grado}</span>
                            <span style={{ ...S.pietraBuff, color: pietraCol(p.buff) }}>{buffStr(p.buff)}</span>
                          </span>
                        </span>
                        <span style={S.pietraFoot}>
                          <span style={S.pietraSlot}>{p.slot} slot</span>
                          <span style={S.crediti}><Coin />{p.crediti}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div style={S.equipList}>
              <div style={{ ...S.equipItem, borderColor: SLOT_BOND }}>
                <span style={{ ...S.gemSmall, background: SLOT_BOND, borderColor: "#6b7480" }} />
                <span style={{ ...S.equipNome, color: INK_DIM }}>Bonding Stone</span>
                <span style={{ ...S.equipBuff, color: INK_DIM }}>lega la creatura</span>
                <span style={S.equipCrediti} />
                <span style={S.bondFixed}>fisso</span>
              </div>
              {incastonate.map((id, i) => {
                const p = PIETRE.find((x) => x.id === id);
                return (
                  <div key={i} style={S.equipItem}>
                    <span style={{ ...S.gemSmall, background: p.colore, borderColor: p.bordo }} />
                    <span style={S.equipNome}>{p.nome}</span>
                    <span style={{ ...S.equipBuff, color: pietraCol(p.buff) }}>{buffStr(p.buff)}</span>
                    <span style={S.equipCrediti}><Coin />{p.crediti}</span>
                    <button style={S.removeBtn} onClick={() => rimuovi(i)}>✕</button>
                  </div>
                );
              })}
              {incastonate.length > 0 && (
                <div style={S.totaleRow}>
                  <span style={S.totaleLabel}>Totale</span>
                  <span style={S.totaleVal}><Coin />{creditiTotali} crediti</span>
                </div>
              )}
            </div>
          </section>

          {/* RIGA BASSA: miniature creature | accesso tabella */}
          <div style={S.bottomRow} className="bottom-row">
            <section style={{ ...S.panel, ...S.cellMini }}>
              <label style={S.fieldLabel}>Seleziona creatura</label>
              <div style={S.miniStrip}>
                {CREATURE.map((c) => (
                  <button key={c.id} onClick={() => cambiaCreatura(c.id)} title={c.nome}
                    className="mini"
                    style={{ ...S.mini, ...(c.id === creaturaId ? S.miniActive : {}) }}>
                    <img src={IMG[c.img]} alt={c.nome} style={S.miniImg} />
                  </button>
                ))}
              </div>
            </section>

            <button style={{ ...S.panel, ...S.cellTable }} className="table-card"
              onClick={() => setPage("tabella")}>
              <span style={S.tableCardIcon}>▦</span>
              <span style={S.tableCardText}>Tutte le creature a confronto</span>
            </button>
          </div>
        </div>
      ) : (
        <TabellaCreature onBack={() => setPage("config")} />
      )}
    </div>
  );
}

function TabellaCreature({ onBack }) {
  const [sortKey, setSortKey] = useState("nome");
  const [dir, setDir] = useState("asc");

  const cols = [
    { k: "nome", label: "Creatura", num: false },
    { k: "tier", label: "Tier", num: false },
    ...STAT_KEYS.map((k) => ({ k, label: STAT_LABEL[k], num: true })),
  ];

  const sorted = useMemo(() => {
    const arr = [...CREATURE];
    arr.sort((a, b) => {
      let va = a[sortKey], vb = b[sortKey];
      if (typeof va === "string") { va = va.toLowerCase(); vb = vb.toLowerCase(); }
      if (va < vb) return dir === "asc" ? -1 : 1;
      if (va > vb) return dir === "asc" ? 1 : -1;
      return 0;
    });
    return arr;
  }, [sortKey, dir]);

  const clickCol = (k) => {
    if (k === sortKey) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(k); setDir("asc"); }
  };

  return (
    <div style={{ ...S.panel, maxWidth: 1000, margin: "0 auto", overflowX: "auto" }}>
      <button style={S.backBtn} onClick={onBack}>← Torna al dettaglio</button>
      <label style={S.fieldLabel}>Confronta tutte le creature — tocca un'intestazione per ordinare</label>
      <table style={S.table}>
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c.k} onClick={() => clickCol(c.k)}
                style={{ ...S.th, textAlign: c.num ? "right" : "left", color: c.num ? STAT_COL[c.k] : INK_DIM }}
                className="th">
                {c.label}
                <span style={S.sortArrow}>
                  {sortKey === c.k ? (dir === "asc" ? " ▲" : " ▼") : ""}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((c) => (
            <tr key={c.id} className="trow">
              <td style={S.tdName}>
                <img src={IMG[c.img]} alt="" style={S.tdImg} />
                {c.nome}
              </td>
              <td style={S.td}>
                <span style={{ ...S.tierPill, background: TIER_COL[c.tier] }}>{c.tier}</span>
              </td>
              {STAT_KEYS.map((k) => (
                <td key={k} style={{ ...S.td, textAlign: "right", color: c[k] ? INK : INK_DIM }}>
                  {c[k]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   TEMA — ardesia grigio-blu
   ───────────────────────────────────────────────────────────── */
const INK = "#dce0e6";
const INK_DIM = "#8b93a0";
const ACCENT = "#6f9fd8";
const SLATE_HL = "#9aa8bc";
const SLOT_BOND = "#565f6b";
const BG = "#14171c";
const PANEL = "#1e232b";
const PANEL2 = "#191d24";
const LINE = "#333b47";
const STONE = "#252b34";

const S = {
  page: {
    minHeight: "100vh",
    background: `linear-gradient(165deg, #222833 0%, ${BG} 62%)`,
    color: INK,
    fontFamily: "'EB Garamond', Georgia, serif",
    padding: "28px 20px 60px",
    boxSizing: "border-box",
  },
  header: { textAlign: "center", maxWidth: 900, margin: "0 auto 28px" },
  eyebrow: { fontSize: 12, letterSpacing: 3, textTransform: "uppercase", color: ACCENT, marginBottom: 10, fontFamily: "'Cinzel', serif" },
  h1: { fontSize: 42, margin: 0, fontWeight: 600, letterSpacing: 1.5, color: "#eef1f5", textShadow: "0 2px 12px rgba(0,0,0,.6)", fontFamily: "'Cinzel', serif" },
  sub: { color: INK_DIM, fontSize: 15, marginTop: 8 },
  backBtn: { background: "transparent", border: `1px solid ${LINE}`, color: INK_DIM, borderRadius: 5, padding: "7px 16px", cursor: "pointer", fontFamily: "inherit", fontSize: 14, marginBottom: 16 },
  pietreCols: { display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginTop: 4 },
  pietraCol: { display: "flex", flexDirection: "column", gap: 8 },
  pietraColHead: { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: INK_DIM, textAlign: "center", paddingBottom: 4, borderBottom: `1px solid ${LINE}`, marginBottom: 2, fontFamily: "'Cinzel', serif" },
  configWrap: { display: "flex", flexDirection: "column", gap: 18, maxWidth: 1000, margin: "0 auto" },
  topRow: { display: "grid", gridTemplateColumns: "1fr 1fr 1.1fr", gap: 18, alignItems: "stretch" },
  bottomRow: { display: "grid", gridTemplateColumns: "1fr 240px", gap: 18 },
  cellImg: { position: "relative", overflow: "hidden", padding: 0, minHeight: 260, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: `radial-gradient(circle at 50% 38%, ${STONE}, #0e1116)` },
  cellRadar: { display: "flex", flexDirection: "column" },
  cellStat: { display: "flex", flexDirection: "column" },
  cellMini: {},
  cellTable: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", textAlign: "center", fontFamily: "inherit" },
  tableCardIcon: { fontSize: 34, color: ACCENT, lineHeight: 1 },
  tableCardText: { fontSize: 13, color: INK_DIM, letterSpacing: 0.5, maxWidth: 160 },
  miniStrip: { display: "flex", flexWrap: "wrap", gap: 10 },
  mini: { width: 66, height: 66, padding: 4, background: STONE, border: `1px solid ${LINE}`, borderRadius: 6, cursor: "pointer", transition: "border-color .15s, transform .1s", display: "flex", alignItems: "center", justifyContent: "center" },
  miniActive: { borderColor: ACCENT, boxShadow: `0 0 0 1px ${ACCENT}` },
  miniImg: { maxWidth: "100%", maxHeight: "100%", objectFit: "contain", filter: "drop-shadow(0 2px 4px rgba(0,0,0,.5))" },
  panelHead2: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  slotInline: { display: "flex", alignItems: "center", gap: 6 },
  slotInlineVal: { fontSize: 12, color: ACCENT, minWidth: 66, textAlign: "center" },
  panel: {
    background: `linear-gradient(180deg, ${PANEL}, ${PANEL2})`,
    border: `1px solid ${LINE}`, borderRadius: 6, padding: 22,
    boxShadow: "0 10px 34px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.03)",
  },
  panelHead: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20 },
  fieldLabel: { display: "block", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: INK_DIM, marginBottom: 8 },
  select: { width: "100%", padding: "10px 12px", background: STONE, color: INK, border: `1px solid ${LINE}`, borderRadius: 4, fontFamily: "inherit", fontSize: 15, boxSizing: "border-box" },
  portraitInner: { flex: 1, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: 12, boxSizing: "border-box" },
  portraitImg: { maxHeight: 168, maxWidth: "90%", objectFit: "contain", filter: "drop-shadow(0 6px 14px rgba(0,0,0,.6))" },
  tierBadge: { position: "absolute", top: 10, left: 10, zIndex: 2, padding: "3px 12px", borderRadius: 3, fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#0e1116", fontWeight: 700 },
  portraitName: { position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center", padding: "16px 8px 8px", fontSize: 17, color: "#eef1f5", background: "linear-gradient(transparent, rgba(0,0,0,.75))", fontFamily: "'Cinzel', serif", letterSpacing: 0.5 },
  stepBtn: { width: 30, height: 30, background: STONE, color: ACCENT, border: `1px solid ${LINE}`, borderRadius: 4, fontSize: 18, cursor: "pointer", lineHeight: 1 },
  slotDots: { display: "flex", gap: 5, flexWrap: "wrap" },
  slotDot: { width: 16, height: 16, borderRadius: 3, border: `1px solid ${ACCENT}`, boxSizing: "border-box", transform: "rotate(45deg)", transition: "background .15s" },
  statTable: { marginTop: 6 },
  statRow: { display: "grid", gridTemplateColumns: "1fr auto 16px auto 46px", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: `1px solid ${LINE}`, fontSize: 15 },
  statName: { color: INK_DIM, fontSize: 13, letterSpacing: 1 },
  statBase: { color: INK_DIM, textAlign: "right" },
  statArrow: { color: LINE, textAlign: "center" },
  statFin: { color: INK, textAlign: "right", fontWeight: 700 },
  statDiff: { color: "#6fb0a0", fontSize: 13, textAlign: "right" },
  radarWrap: { width: "100%", maxWidth: 300, margin: "4px auto 0", aspectRatio: "1 / 1" },
  legend: { display: "flex", justifyContent: "center", gap: 20, margin: "6px 0 4px", fontSize: 13, color: INK_DIM },
  legendItem: { display: "flex", alignItems: "center", gap: 7 },
  legendSwatch: { width: 16, height: 12, borderRadius: 2, display: "inline-block" },
  pietra: { display: "flex", flexDirection: "column", alignItems: "stretch", gap: 6, padding: "10px 10px", background: STONE, border: `1px solid ${LINE}`, borderRadius: 5, textAlign: "left", fontFamily: "inherit", transition: "border-color .15s, transform .1s" },
  pietraTop: { display: "flex", alignItems: "center", gap: 8 },
  pietraInfo: { display: "flex", flexDirection: "column", gap: 1, minWidth: 0 },
  gem: { width: 20, height: 20, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", border: "2px solid", boxShadow: "0 0 6px rgba(0,0,0,.5)", flexShrink: 0 },
  gemSmall: { width: 13, height: 13, borderRadius: "50%", border: "2px solid", flexShrink: 0 },
  pietraNome: { fontSize: 13, color: INK, lineHeight: 1.2 },
  pietraBuff: { fontSize: 11, color: ACCENT, lineHeight: 1.2 },
  pietraSlot: { fontSize: 12.5, color: INK_DIM },
  pietraFoot: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", paddingTop: 5, borderTop: `1px solid ${LINE}` },
  crediti: { fontSize: 12.5, color: "#d8b24a", display: "inline-flex", alignItems: "center", fontWeight: 500 },
  empty: { padding: "18px 14px", border: `1px dashed ${LINE}`, borderRadius: 5, color: INK_DIM, fontSize: 14, fontStyle: "italic", textAlign: "center" },
  equipList: { display: "flex", flexDirection: "column", gap: 6, paddingTop: 16 },
  equipItem: { display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", background: STONE, border: `1px solid ${LINE}`, borderRadius: 5 },
  equipNome: { fontSize: 14, color: INK, flex: 1 },
  equipBuff: { fontSize: 12, color: ACCENT },
  equipCrediti: { fontSize: 12, color: "#d8b24a", display: "inline-flex", alignItems: "center", minWidth: 52, justifyContent: "flex-end" },
  bondFixed: { fontSize: 10, letterSpacing: 1, textTransform: "uppercase", color: INK_DIM, padding: "2px 8px", border: `1px solid ${SLOT_BOND}`, borderRadius: 3 },
  totaleRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", marginTop: 2, background: PANEL2, border: `1px solid ${SLOT_BOND}`, borderRadius: 5 },
  totaleLabel: { fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: INK_DIM, fontFamily: "'Cinzel', serif" },
  totaleVal: { fontSize: 15, color: "#e6c65a", fontWeight: 500, display: "inline-flex", alignItems: "center" },
  removeBtn: { background: "transparent", border: "none", color: "#c07a6a", cursor: "pointer", fontSize: 14, padding: "2px 4px" },
  resetBtn: { display: "inline-flex", alignItems: "center", gap: 6, background: "transparent", border: `1px solid ${LINE}`, color: INK_DIM, borderRadius: 4, padding: "4px 12px", cursor: "pointer", fontFamily: "inherit", fontSize: 12 },
  resetIcon: { fontSize: 14, lineHeight: 1 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14, marginTop: 8 },
  th: { padding: "10px 12px", textAlign: "left", color: INK_DIM, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", borderBottom: `2px solid ${LINE}`, cursor: "pointer", userSelect: "none", whiteSpace: "nowrap" },
  sortArrow: { color: ACCENT, fontSize: 10 },
  td: { padding: "9px 12px", borderBottom: `1px solid ${LINE}`, color: INK, whiteSpace: "nowrap" },
  tdName: { padding: "8px 12px", borderBottom: `1px solid ${LINE}`, color: INK, display: "flex", alignItems: "center", gap: 10, whiteSpace: "nowrap" },
  tdImg: { width: 34, height: 34, objectFit: "contain", filter: "drop-shadow(0 2px 4px rgba(0,0,0,.5))" },
  tierPill: { padding: "2px 10px", borderRadius: 3, fontSize: 10, letterSpacing: 1, textTransform: "uppercase", color: "#0e1116", fontWeight: 700 },
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');
  .pietra:not(:disabled):hover { border-color: ${ACCENT} !important; transform: translateY(-1px); }
  .mini:hover { border-color: ${ACCENT} !important; transform: translateY(-1px); }
  .table-card:hover { border-color: ${ACCENT} !important; }
  .th:hover { color: ${INK} !important; }
  .trow:hover td { background: ${STONE}; }
  @media (max-width: 760px) {
    .top-row { grid-template-columns: 1fr !important; }
    .bottom-row { grid-template-columns: 1fr !important; }
  }
`;
