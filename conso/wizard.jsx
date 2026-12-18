import { useState } from "react";
import { Building2, Calculator, Layers, ListChecks, Info, AlertTriangle, CheckCircle2, ArrowRight, ArrowLeft, Network, Banknote, RotateCcw, GitBranch, Coins, Scale, FileText, TrendingDown, BookOpen, Search, ChevronDown, Compass, Workflow, Receipt, Table, Boxes, Globe, Repeat, Package, GraduationCap, Plus, Trash2 } from "lucide-react";

/* ===================== organisation du module ===================== */
// Six espaces dans un ordre logique : apprendre → voir faire → définir le périmètre → calculer → s'évaluer.
const CONSO_SPACES = [
  { id: "home", ic: "🏠", t: "Accueil", pages: ["overview"] },
  { id: "learn", ic: "📚", t: "Apprendre", d: "Le cours, les normes et le vocabulaire", pages: ["cours", "ifrs", "swissgaap", "compare", "glossary"] },
  { id: "steps", ic: "🧭", t: "Pas à pas", d: "Voir une consolidation se construire", pages: ["wizard", "process"] },
  { id: "scope", ic: "🗺️", t: "Périmètre", d: "Qui consolider, et avec quelle méthode", pages: ["methode", "chain", "multi", "perimetrebuilder", "perimetre"] },
  { id: "calc", ic: "🧮", t: "Calculs", d: "Les calculs et écritures de l'examen", pages: ["goodwill", "feuille", "resultat", "conversion", "impairment", "casparticuliers"] },
  { id: "quiz", ic: "🎯", t: "Quiz", d: "Vérifier ce que tu as compris", pages: ["quiz"] },
];
const CONSO_PAGES = {
  overview: { t: "Accueil", d: "" },
  cours: { t: "Cours en 14 chapitres", d: "Toute la consolidation, de la notion de groupe à la mise en équivalence, avec exercices." },
  ifrs: { t: "Normes IFRS", d: "IFRS 3, 10, 11, 12 et IAS 27, 28 expliquées une à une." },
  swissgaap: { t: "Swiss GAAP RPC", d: "Le cadre RPC et les règles suisses de consolidation (RPC 30)." },
  compare: { t: "IFRS vs Swiss GAAP", d: "Les différences qui tombent à l'examen, thème par thème." },
  glossary: { t: "Glossaire", d: "Les termes de la consolidation, en français et en anglais." },
  wizard: { t: "Assistant de consolidation", d: "Une consolidation complète déroulée étape par étape, avec tes propres chiffres." },
  process: { t: "Les 8 étapes", d: "Le déroulé type d'une consolidation par intégration globale." },
  methode: { t: "Quelle méthode ?", d: "Contrôle exclusif, conjoint ou influence notable : la méthode selon le pourcentage détenu." },
  chain: { t: "Contrôle vs intérêt", d: "Pourcentage de contrôle et pourcentage d'intérêt dans une chaîne de participations." },
  multi: { t: "Groupe à plusieurs sociétés", d: "Quelle méthode pour chaque société : filiale, coentreprise, entreprise associée." },
  perimetrebuilder: { t: "Dessiner mon groupe", d: "Construis l'organigramme de ton groupe : méthodes et pourcentages calculés." },
  perimetre: { t: "Entrées et sorties du périmètre", d: "Prise de contrôle par étapes, perte de contrôle et déconsolidation." },
  goodwill: { t: "Calculateur de goodwill", d: "Goodwill partiel ou complet, à partir du prix payé et de l'actif net." },
  feuille: { t: "Feuille de consolidation", d: "Bilans individuels, éliminations et bilan consolidé dans un seul tableau." },
  resultat: { t: "Résultat consolidé", d: "Du résultat des sociétés au résultat du groupe et des minoritaires." },
  conversion: { t: "Conversion des devises", d: "Filiale étrangère : cours de clôture, cours moyen et écart de conversion." },
  impairment: { t: "Dépréciation du goodwill", d: "Test de l'UGT, affectation de la perte et écriture (IAS 36)." },
  casparticuliers: { t: "Cas particuliers", d: "Cession interne d'immobilisation, marge sur stock ascendante ou descendante." },
  quiz: { t: "Quiz consolidation", d: "Méthodes, calculs et écritures : vérifie tes acquis." },
};
const consoSpaceOf = (id) => CONSO_SPACES.find((sp) => sp.pages.includes(id)) || CONSO_SPACES[0];

function ConsoStart({ onGo, lessons, onOpenLesson, last }) {
  const steps = [
    { n: 1, id: "cours", ic: "📚", t: "Comprendre", d: "Le cours en 14 chapitres, de la notion de groupe à la mise en équivalence." },
    { n: 2, id: "wizard", ic: "🧭", t: "Voir faire", d: "Une consolidation complète, écriture après écriture, avec tes chiffres." },
    { n: 3, id: "feuille", ic: "🧮", t: "Pratiquer", d: "La feuille de consolidation, le goodwill, le résultat consolidé." },
    { n: 4, id: "quiz", ic: "🎯", t: "Vérifier", d: "Le quiz pour savoir si c'est acquis." },
  ];
  const lastPage = last && last !== "overview" && CONSO_PAGES[last] ? last : null;
  return (
    <div className="space-y-6 mb-2">
      {lastPage && (
        <button onClick={() => onGo(lastPage)} className="w-full text-left flex items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 hover:bg-indigo-100 transition-colors">
          <span className="text-xl">↩</span>
          <span className="flex-1 min-w-0"><span className="block text-xs font-semibold text-indigo-500 uppercase tracking-wide">Reprendre où tu t'es arrêté</span><span className="block text-sm font-bold text-indigo-900">{consoSpaceOf(lastPage).ic} {CONSO_PAGES[lastPage].t}</span></span>
          <ArrowRight size={18} className="text-indigo-500" />
        </button>
      )}
      <div>
        <h2 className="text-base font-bold text-slate-800 mb-1">Par où commencer ?</h2>
        <p className="text-sm text-slate-500 mb-3">Quatre étapes, dans cet ordre. Tu peux aussi aller directement à ce dont tu as besoin plus bas.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {steps.map((st) => (
            <button key={st.id} onClick={() => onGo(st.id)} className="text-left rounded-xl bg-white border border-slate-200 p-3 sm:p-4 hover:shadow-md hover:-translate-y-0.5 hover:border-indigo-300 transition-all flex flex-col">
              <span className="flex items-center gap-2"><span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-sm font-bold grid place-items-center">{st.n}</span><span className="text-xl">{st.ic}</span></span>
              <span className="mt-2 font-bold text-slate-800">{st.t}</span>
              <span className="text-[11px] sm:text-xs text-slate-500 leading-snug mt-1 flex-1">{st.d}</span>
              <span className="hidden sm:flex text-xs font-semibold text-indigo-600 items-center gap-1 mt-2">{CONSO_PAGES[st.id].t} <ArrowRight size={12} /></span>
            </button>
          ))}
        </div>
        <button onClick={() => onGo("methode")} className="mt-3 block text-left text-sm text-slate-600 hover:text-indigo-700"><span className="font-semibold">Une participation à classer ?</span> Commence par <span className="font-semibold text-indigo-600 underline underline-offset-2">Quelle méthode ?</span> (intégration globale, proportionnelle ou mise en équivalence).</button>
      </div>
      <LessonSearch lessons={lessons} onOpen={onOpenLesson} />
      <div>
        <h2 className="text-base font-bold text-slate-800 mb-3">Tout le module</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {CONSO_SPACES.filter((sp) => sp.id !== "home").map((sp) => (
            <div key={sp.id} className="rounded-xl bg-white border border-slate-200 p-3.5">
              <div className="flex items-baseline gap-2 mb-2"><span className="text-lg">{sp.ic}</span><span className="font-bold text-slate-800">{sp.t}</span><span className="text-xs text-slate-400">{sp.d}</span></div>
              <div className="space-y-1">
                {sp.pages.map((pid) => (
                  <button key={pid} onClick={() => onGo(pid)} className="w-full text-left rounded-lg px-2.5 py-1.5 hover:bg-indigo-50 flex items-start gap-2 group">
                    <ArrowRight size={13} className="text-slate-300 group-hover:text-indigo-500 mt-1 shrink-0" />
                    <span className="min-w-0"><span className="block text-sm font-semibold text-slate-700 group-hover:text-indigo-700">{CONSO_PAGES[pid].t}</span><span className="block text-xs text-slate-500 leading-snug">{CONSO_PAGES[pid].d}</span></span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===================== helpers ===================== */
const num = (v) => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };
const fmt = (n) => {
  if (n === null || n === undefined || isNaN(n)) return "–";
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'");
};

/* ===================== atoms ===================== */
function Field({ label, hint, value, onChange, suffix = "CHF" }) {
  return (
    <label className="flex items-center justify-between gap-3 py-1.5 border-b border-slate-100 last:border-0">
      <span className="text-sm text-slate-600 leading-tight">
        {label}{hint && <span className="block text-xs text-slate-400">{hint}</span>}
      </span>
      <span className="flex items-center gap-1 shrink-0">
        <input type="number" value={value} onChange={(e) => onChange(e.target.value)}
          className="w-28 rounded-md border border-slate-300 px-2 py-1 text-right text-sm tabular-nums focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none" />
        <span className="text-xs text-slate-400 w-10">{suffix}</span>
      </span>
    </label>
  );
}
function Card({ title, icon, children, accent = "slate" }) {
  const ring = { indigo: "border-indigo-100", red: "border-red-100", emerald: "border-emerald-100", slate: "border-slate-200", amber: "border-amber-100" }[accent];
  return (
    <div className={`rounded-xl border ${ring} bg-white shadow-sm p-5`}>
      {title && <div className="flex items-center gap-2 mb-3 text-slate-800 font-semibold">{icon}{title}</div>}
      {children}
    </div>
  );
}
function Note({ children, type = "info" }) {
  const map = {
    info: ["bg-slate-50 border-slate-200 text-slate-500", <Info size={16} className="shrink-0 mt-0.5 text-slate-400" />],
    warn: ["bg-amber-50 border-amber-200 text-amber-800", <AlertTriangle size={16} className="shrink-0 mt-0.5 text-amber-500" />],
    tip: ["bg-indigo-50 border-indigo-200 text-indigo-700", <ArrowRight size={16} className="shrink-0 mt-0.5" />],
  }[type];
  return <div className={`flex items-start gap-2 text-xs border rounded-lg p-3 ${map[0]} mt-3`}>{map[1]}<span>{children}</span></div>;
}

/* ===================== diagrams ===================== */
function GroupSchema({ pct, kind }) {
  const minor = 100 - pct;
  const sub = { exclusif: "Intégration globale", notable: "Mise en équivalence", conjoint: "Contrôle conjoint" }[kind];
  return (
    <svg viewBox="0 0 420 215" className="w-full max-w-md mx-auto">
      <rect x="150" y="8" width="120" height="50" rx="8" fill="#4f46e5" />
      <text x="210" y="30" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Société Mère</text>
      <text x="210" y="46" textAnchor="middle" fill="#e0e7ff" fontSize="10">Consolidante</text>
      <line x1="210" y1="58" x2="210" y2="148" stroke="#818cf8" strokeWidth="2" />
      <rect x="176" y="92" width="68" height="20" rx="4" fill="#fff" stroke="#a5b4fc" />
      <text x="210" y="106" textAnchor="middle" fill="#4338ca" fontSize="11" fontWeight="700">{pct} %</text>
      <rect x="150" y="148" width="120" height="52" rx="8" fill="#334155" />
      <text x="210" y="170" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">{kind === "conjoint" ? "Coentreprise" : "Filiale"}</text>
      <text x="210" y="187" textAnchor="middle" fill="#cbd5e1" fontSize="10">{sub}</text>
      {kind === "exclusif" && (<>
        <rect x="308" y="148" width="104" height="52" rx="8" fill="#fef3c7" stroke="#fcd34d" strokeDasharray="4" />
        <text x="360" y="170" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="600">Minoritaires</text>
        <text x="360" y="187" textAnchor="middle" fill="#b45309" fontSize="11">{minor} %</text>
        <line x1="308" y1="174" x2="270" y2="174" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4" />
      </>)}
    </svg>
  );
}
function SplitBar({ left, right, lLabel, rLabel, lColor = "indigo", rColor = "amber" }) {
  const tot = left + right || 1;
  const lp = Math.max(4, Math.min(96, (left / tot) * 100));
  const cl = { indigo: "bg-indigo-500", amber: "bg-amber-400", emerald: "bg-emerald-500", slate: "bg-slate-400" };
  return (
    <div>
      <div className="flex h-12 rounded-lg overflow-hidden text-white text-xs font-semibold">
        <div className={`${cl[lColor]} flex items-center justify-center`} style={{ width: `${lp}%` }}>{fmt(left)}</div>
        <div className={`${cl[rColor]} flex items-center justify-center`} style={{ width: `${100 - lp}%` }}>{fmt(right)}</div>
      </div>
      <div className="flex justify-between text-xs text-slate-500 mt-1"><span>{lLabel}</span><span>{rLabel}</span></div>
    </div>
  );
}

/* ===================== journal entry ===================== */
function Journal({ n, title, note, lines }) {
  const d = lines.reduce((a, l) => a + (l.debit || 0), 0);
  const c = lines.reduce((a, l) => a + (l.credit || 0), 0);
  return (
    <div className="rounded-lg border border-slate-200 overflow-hidden">
      <div className="bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 flex items-center gap-2">
        <span className="w-5 h-5 rounded bg-indigo-600 text-white text-xs flex items-center justify-center shrink-0">{n}</span>{title}
      </div>
      <table className="w-full text-sm">
        <thead><tr className="text-xs text-slate-400 border-b border-slate-100">
          <th className="text-left px-3 py-1 font-medium">Compte</th>
          <th className="text-right px-3 py-1 font-medium w-20">Débit</th>
          <th className="text-right px-3 py-1 font-medium w-20">Crédit</th>
        </tr></thead>
        <tbody>
          {lines.map((l, i) => (
            <tr key={i} className="border-b border-slate-50">
              <td className={`px-3 py-1.5 ${l.credit ? "pl-8 text-slate-500" : "text-slate-700"}`}>{l.compte}</td>
              <td className="px-3 py-1.5 text-right tabular-nums">{l.debit ? fmt(l.debit) : ""}</td>
              <td className="px-3 py-1.5 text-right tabular-nums">{l.credit ? fmt(l.credit) : ""}</td>
            </tr>
          ))}
          <tr className="font-semibold text-slate-800 bg-slate-50">
            <td className="px-3 py-1.5">Total</td>
            <td className="px-3 py-1.5 text-right tabular-nums">{fmt(d)}</td>
            <td className="px-3 py-1.5 text-right tabular-nums">{fmt(c)}</td>
          </tr>
        </tbody>
      </table>
      {note && <div className="px-3 py-2 text-xs text-slate-500 bg-white border-t border-slate-100">{note}</div>}
    </div>
  );
}

/* ===================== balance sheet view ===================== */
function BilanView({ title, actifs, passifs, accent = "slate", badge }) {
  const tA = actifs.reduce((a, x) => a + x.v, 0);
  const tP = passifs.reduce((a, x) => a + x.v, 0);
  const head = { slate: "bg-slate-700", indigo: "bg-indigo-600", emerald: "bg-emerald-600", amber: "bg-amber-600" }[accent];
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className={`${head} text-white px-3 py-2 text-sm font-semibold flex items-center justify-between gap-2`}>
        <span className="flex items-center gap-2"><Banknote size={15} />{title}</span>{badge}
      </div>
      <div className="grid grid-cols-2 divide-x divide-slate-100">
        <div className="p-3">
          <div className="text-xs font-semibold uppercase text-slate-400 mb-1">Actif</div>
          {actifs.map((x, i) => (<div key={i} className="flex justify-between gap-2 py-1 text-xs text-slate-700"><span>{x.l}</span><span className="tabular-nums">{fmt(x.v)}</span></div>))}
          <div className="flex justify-between py-1.5 mt-1 border-t border-slate-300 font-bold text-xs text-slate-900"><span>Total</span><span className="tabular-nums">{fmt(tA)}</span></div>
        </div>
        <div className="p-3">
          <div className="text-xs font-semibold uppercase text-slate-400 mb-1">Passif</div>
          {passifs.map((x, i) => (<div key={i} className="flex justify-between gap-2 py-1 text-xs text-slate-700"><span>{x.l}</span><span className="tabular-nums">{fmt(x.v)}</span></div>))}
          <div className="flex justify-between py-1.5 mt-1 border-t border-slate-300 font-bold text-xs text-slate-900"><span>Total</span><span className="tabular-nums">{fmt(tP)}</span></div>
        </div>
      </div>
    </div>
  );
}

/* ===================== DSCG-style table (Vu UE4) ===================== */
function UE4Cols({ title, note, cols, rows }) {
  const cell = (v) => (v === null || v === undefined || v === "") ? "" : (typeof v === "string" ? v : fmt(v));
  return (
    <div className="rounded-lg border border-slate-300 bg-white overflow-hidden">
      <div className="bg-slate-800 text-white px-3 py-1.5 text-xs font-semibold flex items-center gap-2"><Table size={13} />{title}</div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-max">
          <thead><tr className="bg-slate-100 text-slate-600 text-xs">
            <th className="px-3 py-1.5 text-left font-medium">{cols[0]}</th>
            {cols.slice(1).map((c, i) => <th key={i} className="px-3 py-1.5 text-right font-medium">{c}</th>)}
          </tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={`border-t border-slate-100 ${r.bold ? "font-semibold bg-slate-50 text-slate-900" : "text-slate-700"}`}>
                <td className={`px-3 py-1.5 ${r.indent ? "pl-6 text-slate-500" : ""}`}>
                  {r.label}
                  {r.calc && <span className="block text-xs font-normal text-slate-400 mt-0.5 leading-snug">{r.calc}</span>}
                </td>
                {r.vals.map((v, j) => <td key={j} className="px-3 py-1.5 text-right tabular-nums">{cell(v)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <div className="px-3 py-2 text-xs text-slate-500 border-t border-slate-100">{note}</div>}
    </div>
  );
}

/* ===================== why / impact + IFRS vs Swiss GAAP ===================== */
function WhyCard({ why, impact }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
        <div className="p-4 bg-indigo-50">
          <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700 mb-1.5 flex items-center gap-1.5"><Info size={14} /> Pourquoi cette étape</div>
          <p className="text-sm text-slate-700 leading-relaxed">{why}</p>
        </div>
        <div className="p-4 bg-emerald-50">
          <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700 mb-1.5 flex items-center gap-1.5"><ArrowRight size={14} /> Impact sur les comptes</div>
          <p className="text-sm text-slate-700 leading-relaxed">{impact}</p>
        </div>
      </div>
    </div>
  );
}
function RefDiff({ rows }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-50 flex items-center gap-2"><Scale size={16} className="text-slate-500" /> IFRS vs Swiss GAAP RPC 30 — à cette étape</div>
      <div className="divide-y divide-slate-100">
        {rows.map((r, i) => (
          <div key={i} className="p-4">
            <div className="text-sm font-semibold text-slate-800 mb-2">{r.topic}</div>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3">
                <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700 mb-1">IFRS</div>
                <p className="text-sm text-slate-700 leading-relaxed">{r.ifrs}</p>
              </div>
              <div className="rounded-lg border border-red-100 bg-red-50 p-3">
                <div className="text-xs font-semibold uppercase tracking-wide text-red-700 mb-1">Swiss GAAP RPC 30</div>
                <p className="text-sm text-slate-700 leading-relaxed">{r.swiss}</p>
              </div>
            </div>
            {r.note && <p className="text-xs text-slate-500 mt-2 flex gap-1.5"><ArrowRight size={13} className="shrink-0 mt-0.5 text-slate-400" /><span><strong className="text-slate-600">En clair :</strong> {r.note}</span></p>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===================== data & compute ===================== */
const PRESET = {
  pctMere: "80", prix: "800", fCap: "500", fResAcq: "300", ecart: "100", jvNci: "190",
  fActifs: "1400", fResClot: "450", fDettes: "450", mActifs: "1700", mCap: "1000", mRes: "700", mDettes: "800",
  creanceIG: "120", margeStock: "20", taux: "0",
};
function compute(d, opt) {
  const pct = num(d.pctMere) / 100;
  const t = num(d.taux) / 100;
  const ecart = num(d.ecart);
  const DTL = ecart * t;
  const ecartNet = ecart - DTL;
  const prix = num(d.prix);
  const X = num(d.fCap) + num(d.fResAcq) + ecartNet;
  const deltaR = num(d.fResClot) - num(d.fResAcq);
  const qpGroupe = X * pct;
  const qpNci = X * (1 - pct);
  const gwPartial = prix - qpGroupe;
  const gwFull = prix + num(d.jvNci) - X;
  const full = opt.method === "full";
  const gw = full ? gwFull : gwPartial;
  const gwEmbeddedME = prix - qpGroupe;
  const nciAcq = full ? num(d.jvNci) : qpNci;
  const nci = nciAcq + (1 - pct) * deltaR;
  const marge = num(d.margeStock);
  const resConso = num(d.mRes) + pct * deltaR - marge;
  const ic = num(d.creanceIG);
  const compense = opt.ref === "swissgaap" && opt.gwTreat === "compense";
  const badwill = gw < 0;
  const gwActif = (compense || badwill) ? 0 : gw;
  const resConsoFinal = (compense || badwill) ? resConso - gw : resConso;
  const cActifs = num(d.mActifs) + num(d.fActifs) + ecart - ic - marge;
  const totActif = gwActif + cActifs;
  const totPassif = num(d.mCap) + resConsoFinal + nci + (num(d.mDettes) + num(d.fDettes) - ic) + DTL;
  const okBilan = Math.abs(totActif - totPassif) < 0.5;
  const amortAnnual = opt.amort > 0 ? gw / opt.amort : 0;
  const valME = prix + pct * deltaR;
  return { pct, t, DTL, ecart, ecartNet, prix, X, deltaR, qpGroupe, qpNci, gwPartial, gwFull, full, gw, gwEmbeddedME, nciAcq, nci, marge, resConso, ic, compense, gwActif, resConsoFinal, cActifs, totActif, totPassif, okBilan, amortAnnual, valME };
}

const RETRAITEMENTS = [
  { cat: "A — Homogénéité (uniformiser les méthodes)", color: "indigo", items: [
    ["Amortissements", "Aligner durées et modes (linéaire/dégressif) sur la politique du groupe."],
    ["Stocks", "Méthode unique (FIFO ou coût moyen pondéré) pour tout le groupe."],
    ["Provisions", "Évaluées selon les critères du groupe ; reprise des provisions non conformes."],
    ["Frais de développement (IAS 38)", "Activation si critères remplis, sinon en charges."],
    ["Locations (IFRS 16)", "Tout contrat au bilan : droit d'utilisation + dette de loyer."],
    ["Coûts d'emprunt (IAS 23)", "Incorporation obligatoire au coût des actifs qualifiés."],
    ["Avantages du personnel (IAS 19)", "Provisionner les engagements de retraite (prestations définies)."],
    ["Reconnaissance du revenu (IFRS 15)", "Même modèle en 5 étapes dans toutes les filiales."],
    ["Écritures purement fiscales", "Annuler réserves latentes / amortissements fiscaux (CO) — clé en Suisse."],
  ] },
  { cat: "B — Évaluation à la juste valeur (PPA, à l'acquisition)", color: "emerald", items: [
    ["Immobilisations corporelles", "Réévaluées à la juste valeur → écart d'évaluation."],
    ["Incorporels identifiables", "Marques, relations clients, technologie non inscrites chez la cible."],
    ["Stocks", "À la JV ; le déstockage ultérieur impacte le résultat."],
    ["Passifs éventuels (IFRS 3)", "Comptabilisés à la JV même si non reconnus chez la cible."],
    ["Impôts différés (IAS 12)", "Sur chaque écart d'évaluation → ajuste le goodwill."],
  ] },
  { cat: "C — Conversion (filiales étrangères)", color: "amber", items: [
    ["Bilan", "Converti au cours de clôture."],
    ["Compte de résultat", "Converti au cours moyen de la période."],
    ["Écart de conversion", "Porté en capitaux propres (réserve de conversion / OCI)."],
    ["Goodwill", "Libellé dans la monnaie de la filiale puis converti au cours de clôture."],
  ] },
  { cat: "D — Éliminations intragroupe", color: "red", items: [
    ["Créances / dettes réciproques", "Annulation des soldes entre sociétés du périmètre."],
    ["Produits / charges réciproques", "Ventes/achats, intérêts, redevances, loyers internes."],
    ["Dividendes intragroupe", "Élimination du produit chez la mère (déjà dans les réserves)."],
    ["Marge interne sur stock", "Profit non réalisé tant que le bien n'est pas sorti du groupe."],
    ["Plus-value interne sur immobilisation", "Annulée + correction des amortissements ultérieurs."],
    ["Provisions internes", "Dépréciation de créance ou de titres intragroupe à neutraliser."],
  ] },
  { cat: "E — Impôts différés sur retraitements", color: "slate", items: [
    ["Sur retraitements d'homogénéité", "Tout retraitement modifiant le résultat génère un impôt différé."],
    ["Sur éliminations de résultats internes", "La marge éliminée crée un actif d'impôt différé."],
  ] },
];

const GLOSSARY = [
  { t: "Périmètre de consolidation", en: "Scope of consolidation", d: "Ensemble des sociétés retenues dans les comptes consolidés et la méthode appliquée à chacune." },
  { t: "Société mère / consolidante", en: "Parent company", d: "Société qui établit les comptes consolidés et contrôle les autres entités du groupe." },
  { t: "Contrôle exclusif", en: "Control", d: "Pouvoir de diriger les politiques financières et opérationnelles. IFRS 10 : pouvoir + rendements variables + lien entre les deux. → Intégration globale." },
  { t: "Contrôle conjoint", en: "Joint control", d: "Partage contractuel du contrôle ; décisions clés à l'unanimité. → Mise en équivalence (IFRS) ou intégration proportionnelle (Swiss GAAP)." },
  { t: "Influence notable", en: "Significant influence", d: "Pouvoir de participer aux décisions sans les contrôler (présumé dès 20 %). → Mise en équivalence." },
  { t: "Intégration globale", en: "Full consolidation", d: "Reprise de 100 % des actifs et passifs de la filiale ; les minoritaires sont isolés au passif." },
  { t: "Intégration proportionnelle", en: "Proportional consolidation", d: "Reprise de la seule quote-part des actifs/passifs. Autorisée en Swiss GAAP, supprimée en IFRS pour les coentreprises." },
  { t: "Mise en équivalence", en: "Equity method", d: "Les titres figurent en une ligne, valorisés à la quote-part de l'actif net, ajustée du résultat de l'entité." },
  { t: "Goodwill / Écart d'acquisition", en: "Goodwill", d: "Excédent du prix payé sur la juste valeur de la quote-part d'actif net identifiable acquise (synergies, capital humain…)." },
  { t: "Goodwill négatif / Badwill", en: "Bargain purchase", d: "Prix payé inférieur à la JV de l'actif net acquis. IFRS : comptabilisé immédiatement en produit après réexamen." },
  { t: "Goodwill complet", en: "Full goodwill method", d: "Minoritaires évalués à la juste valeur ; le goodwill inclut leur part. Option IFRS." },
  { t: "Goodwill partiel", en: "Partial goodwill method", d: "Minoritaires évalués à leur quote-part d'actif net ; le goodwill ne porte que sur le groupe. Usuel en Swiss GAAP." },
  { t: "Intérêts minoritaires", en: "Non-controlling interests (NCI)", d: "Part des capitaux propres de la filiale détenue par des actionnaires hors groupe." },
  { t: "Juste valeur", en: "Fair value", d: "Prix de transfert d'un actif/passif entre intervenants de marché. Base de l'allocation du prix (PPA)." },
  { t: "Actif net identifiable", en: "Net identifiable assets", d: "Actifs identifiables − passifs repris, à la JV à la date d'acquisition (incorporels inclus)." },
  { t: "Écart d'évaluation", en: "Fair value adjustment", d: "Plus/moins-value latente entre valeur comptable et juste valeur des actifs/passifs identifiables." },
  { t: "Éliminations intragroupe", en: "Intragroup eliminations", d: "Suppression des créances/dettes, produits/charges et résultats internes réciproques." },
  { t: "Résultats internes / marges internes", en: "Unrealised intragroup profits", d: "Bénéfice sur une opération interne à éliminer tant que l'actif n'est pas sorti du groupe." },
  { t: "Retraitements d'homogénéité", en: "Uniformity adjustments", d: "Alignement des méthodes comptables des filiales sur celles du groupe avant cumul." },
  { t: "Conversion des comptes", en: "Foreign currency translation", d: "Bilan au cours de clôture, résultat au cours moyen ; écart en capitaux propres (OCI)." },
  { t: "Réserves consolidées", en: "Consolidated reserves", d: "Réserves de la mère + quote-part du groupe dans les résultats accumulés des filiales depuis l'acquisition." },
  { t: "% de contrôle", en: "Control percentage", d: "Droits de vote détenus directement et via les sociétés contrôlées. Détermine la méthode. Binaire à chaque maillon." },
  { t: "% d'intérêt", en: "Interest percentage", d: "Part économique du groupe dans une entité (quote-part des capitaux propres et du résultat). Multiplicatif le long d'une chaîne." },
  { t: "Date d'acquisition", en: "Acquisition date", d: "Date de prise de contrôle ; fige les capitaux propres servant au calcul du goodwill." },
  { t: "Test de dépréciation", en: "Impairment test", d: "Vérification annuelle (IAS 36) que la valeur recouvrable du goodwill n'est pas inférieure à sa valeur comptable." },
];

const COMPARE = [
  ["Référentiel comptes consolidés", "IFRS 10, IFRS 11, IAS 28, IFRS 3", "Swiss GAAP RPC 30"],
  ["Contrôle exclusif", "Intégration globale", "Intégration globale"],
  ["Contrôle conjoint", "Coentreprise : mise en équivalence — Activité conjointe : quote-part des actifs/passifs", "Intégration proportionnelle OU mise en équivalence"],
  ["Influence notable", "Mise en équivalence", "Mise en équivalence"],
  ["Goodwill — traitement", "Capitalisé, NON amorti, test de dépréciation annuel (IAS 36)", "Option A : capitalisé + amorti (usuel 5 ans, max 20) + test • Option B : compensation avec les capitaux propres"],
  ["Méthode de goodwill", "Au choix par transaction : complet ou partiel", "Généralement partiel"],
  ["Intérêts minoritaires", "Au choix : juste valeur ou quote-part d'actif net", "Quote-part de l'actif net"],
  ["Goodwill négatif (badwill)", "Produit immédiat après réexamen", "Selon l'option retenue"],
  ["Compensation goodwill / fonds propres", "Interdite", "Autorisée — avec mention en annexe de l'effet théorique"],
];

const PROCESS8 = [
  ["Déterminer le périmètre", "Recenser les participations et qualifier le contrôle pour affecter la méthode à chacune.", "Exclure les entités sans influence (< 20 %), traitées en simples actifs financiers."],
  ["Retraitements d'homogénéité", "Aligner les méthodes comptables des filiales sur le référentiel du groupe.", "Ex. : une filiale amortit en linéaire alors que le groupe utilise le dégressif → on retraite."],
  ["Conversion des comptes étrangers", "Bilan au cours de clôture, résultat au cours moyen.", "L'écart de conversion est porté en capitaux propres (réserve de conversion / OCI)."],
  ["Cumul des comptes", "Additionner ligne à ligne (intégration globale = 100 % ; proportionnelle = quote-part).", "À ce stade, les opérations internes sont encore comptées en double."],
  ["Éliminer les opérations intragroupe", "Supprimer créances/dettes, produits/charges et résultats internes.", "Marge sur stock : mère vend 100 (coût 80) à sa filiale, le bien reste en stock → on élimine 20."],
  ["Éliminer les titres & calculer le goodwill", "Annuler les titres contre les capitaux propres de la filiale à l'acquisition.", "On réévalue d'abord les actifs/passifs à la JV avant de dégager le goodwill."],
  ["Partager les capitaux propres", "Répartir les capitaux propres entre part du groupe (réserves consolidées) et minoritaires.", "Les minoritaires reçoivent leur quote-part d'actif net + leur part des résultats post-acquisition."],
  ["Établir les états consolidés", "Bilan, résultat, flux, variation des capitaux propres et annexe consolidés.", "L'annexe précise le périmètre, les méthodes et — en Swiss GAAP — l'effet du goodwill compensé."],
];

/* ===================== reference sections ===================== */
function Overview({ goWizard, onGo, lessons, onOpenLesson, last }) {
  const [pct, setPct] = useState(60);
  const [conjoint, setConjoint] = useState(false);
  let res;
  if (conjoint) res = { titre: "Contrôle conjoint", m: "IFRS : mise en équivalence (coentreprise) — Swiss GAAP : intégration proportionnelle ou mise en équivalence", col: "amber", ifrs: "IFRS 11 / IAS 28", rpc: "RPC 30" };
  else if (pct > 50) res = { titre: "Contrôle exclusif", m: "Intégration globale (100 % des actifs et passifs, minoritaires isolés)", col: "indigo", ifrs: "IFRS 10", rpc: "RPC 30" };
  else if (pct >= 20) res = { titre: "Influence notable", m: "Mise en équivalence (valeur des titres réévaluée)", col: "emerald", ifrs: "IAS 28", rpc: "RPC 30" };
  else res = { titre: "Aucune influence significative", m: "Simple participation → actif financier", col: "slate", ifrs: "IFRS 9", rpc: "Titre" };
  const pathId = conjoint ? "conjoint" : pct > 50 ? "exclusif" : pct >= 20 ? "notable" : null;
  const colMap = { indigo: "bg-indigo-50 border-indigo-200 text-indigo-900", emerald: "bg-emerald-50 border-emerald-200 text-emerald-900", amber: "bg-amber-50 border-amber-200 text-amber-900", slate: "bg-slate-50 border-slate-200 text-slate-700" };
  const methods = [
    { t: "Intégration globale", c: "Contrôle exclusif", s: "> 50 %", d: "On reprend 100 % des actifs/passifs ; la part des autres actionnaires apparaît en intérêts minoritaires.", color: "indigo" },
    { t: "Intégration proportionnelle", c: "Contrôle conjoint", s: "≈ 50/50", d: "On reprend la quote-part de chaque actif/passif. Pas de minoritaires. Swiss GAAP uniquement (coentreprises).", color: "amber" },
    { t: "Mise en équivalence", c: "Influence notable", s: "20–50 %", d: "Une seule ligne au bilan : la valeur des titres = quote-part d'actif net, ajustée du résultat.", color: "emerald" },
  ];
  if (onGo) return <ConsoStart onGo={onGo} lessons={lessons} onOpenLesson={onOpenLesson} last={last} />;
  return (
    <div className="space-y-6">
      <Card title="Le principe" icon={<Info size={18} className="text-indigo-600" />} accent="indigo">
        <p className="text-sm text-slate-600 leading-relaxed">Consolider, c'est présenter un groupe de sociétés <strong>comme une seule entité économique</strong>. La <strong>méthode</strong> dépend du <strong>degré de contrôle</strong> de la mère sur chaque participation.</p>
      </Card>
      <div className="grid md:grid-cols-3 gap-4">
        {methods.map((m) => (
          <div key={m.t} className={`rounded-xl border p-4 ${colMap[m.color]}`}>
            <div className="text-xs font-semibold uppercase tracking-wide opacity-70">{m.c}</div>
            <div className="text-lg font-bold mt-0.5">{m.t}</div>
            <div className="text-xs font-medium mt-1 opacity-80">Seuil indicatif : {m.s}</div>
            <p className="text-xs mt-2 leading-relaxed opacity-90">{m.d}</p>
          </div>
        ))}
      </div>
      <Card title="Quelle méthode pour ma participation ?" icon={<Network size={18} className="text-indigo-600" />}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-600">Pourcentage de droits de vote détenus</span>
          <span className="text-2xl font-bold text-indigo-700 tabular-nums">{pct} %</span>
        </div>
        <input type="range" min="0" max="100" value={pct} onChange={(e) => setPct(Number(e.target.value))} className="w-full accent-indigo-600" />
        <label className="flex items-center gap-2 mt-3 text-sm text-slate-600 cursor-pointer">
          <input type="checkbox" checked={conjoint} onChange={(e) => setConjoint(e.target.checked)} className="accent-indigo-600 w-4 h-4" />
          Accord de contrôle conjoint (coentreprise)
        </label>
        <div className={`mt-4 rounded-lg border p-4 ${colMap[res.col]}`}>
          <div className="text-xs font-semibold uppercase tracking-wide opacity-70">Résultat</div>
          <div className="text-lg font-bold">{res.titre}</div>
          <p className="text-sm mt-1">{res.m}</p>
          <div className="flex flex-wrap gap-2 mt-3 text-xs">
            <span className="px-2 py-1 rounded bg-white/70 font-medium">IFRS : {res.ifrs}</span>
            <span className="px-2 py-1 rounded bg-white/70 font-medium">Swiss GAAP : {res.rpc}</span>
          </div>
        </div>
        <Note type="warn">Le pourcentage n'est qu'un <strong>indicateur</strong>. En IFRS 10, le contrôle s'apprécie sur la <strong>substance</strong> (pouvoir réel, rendements variables, contrôle de fait).</Note>
        <button onClick={() => goWizard(pathId)} className="mt-4 w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 text-white text-sm font-medium py-2.5 hover:bg-indigo-700">
          <Compass size={16} /> {pathId ? "Dérouler cette méthode pas à pas" : "Ouvrir l'assistant pas à pas"}
        </button>
      </Card>
    </div>
  );
}

function Glossary() {
  const [q, setQ] = useState("");
  const list = GLOSSARY.filter((g) => (g.t + g.en + g.d).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-4">
      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un terme (goodwill, NCI, fair value…)"
          className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none" />
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        {list.map((g) => (
          <div key={g.t} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="font-semibold text-slate-800">{g.t}</div>
            <div className="text-xs text-indigo-600 font-medium italic mb-1.5">{g.en}</div>
            <p className="text-sm text-slate-600 leading-relaxed">{g.d}</p>
          </div>
        ))}
        {list.length === 0 && <p className="text-sm text-slate-400 col-span-2 text-center py-6">Aucun terme trouvé.</p>}
      </div>
    </div>
  );
}

function Comparison() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4"><div className="font-bold text-indigo-900 text-lg">IFRS</div><p className="text-xs text-indigo-700 mt-1">Référentiel international. Goodwill jamais amorti, testé chaque année.</p></div>
        <div className="rounded-xl border border-red-200 bg-red-50 p-4"><div className="font-bold text-red-900 text-lg">Swiss GAAP RPC</div><p className="text-xs text-red-700 mt-1">Référentiel suisse, plus souple. Goodwill amortissable ou compensable avec les fonds propres.</p></div>
      </div>
      <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-max">
          <thead><tr className="bg-slate-800 text-white text-left">
            <th className="px-3 py-2.5 font-semibold">Critère</th>
            <th className="px-3 py-2.5 font-semibold">IFRS</th>
            <th className="px-3 py-2.5 font-semibold">Swiss GAAP RPC 30</th>
          </tr></thead>
          <tbody>
            {COMPARE.map((r, i) => (
              <tr key={i} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                <td className="px-3 py-2.5 font-medium text-slate-700 align-top border-t border-slate-100">{r[0]}</td>
                <td className="px-3 py-2.5 text-slate-600 align-top border-t border-slate-100">{r[1]}</td>
                <td className="px-3 py-2.5 text-slate-600 align-top border-t border-slate-100">{r[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Process8() {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-2">
      <p className="text-sm text-slate-500 mb-3">Le déroulé classique d'une consolidation par intégration globale. Clique pour déplier le détail.</p>
      {PROCESS8.map((st, i) => (
        <div key={i} className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50">
            <span className="shrink-0 w-7 h-7 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
            <span className="font-semibold text-slate-800 flex-1">{st[0]}</span>
            <ChevronDown size={18} className={`text-slate-400 transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && (
            <div className="px-4 pb-4 pl-14">
              <p className="text-sm text-slate-600 leading-relaxed">{st[1]}</p>
              <div className="mt-2 flex items-start gap-2 text-xs text-indigo-700 bg-indigo-50 rounded-lg p-2.5">
                <ArrowRight size={14} className="shrink-0 mt-0.5" /><span>{st[2]}</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const GW_PRESET = { pct: "80", prix: "800", cap: "500", res: "300", pv: "100", nci: "190" };
function GoodwillQuick() {
  const [s, setS] = useState(GW_PRESET);
  const u = (k) => (v) => setS((p) => ({ ...p, [k]: v }));
  const pct = num(s.pct) / 100;
  const X = num(s.cap) + num(s.res) + num(s.pv);
  const qpG = X * pct, qpM = X * (1 - pct);
  const gwPart = num(s.prix) - qpG;
  const gwFull = num(s.prix) + num(s.nci) - X;
  const badwill = gwPart < 0;
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div className="space-y-4">
        <Card title="Données de l'acquisition" icon={<Calculator size={18} className="text-indigo-600" />}>
          <Field label="Pourcentage acquis" value={s.pct} onChange={u("pct")} suffix="%" />
          <Field label="Coût d'acquisition" value={s.prix} onChange={u("prix")} />
        </Card>
        <Card title="Filiale à l'acquisition (juste valeur)" icon={<Building2 size={18} className="text-slate-600" />}>
          <Field label="Capital social" value={s.cap} onChange={u("cap")} />
          <Field label="Réserves" value={s.res} onChange={u("res")} />
          <Field label="Écart d'évaluation" hint="plus-values latentes" value={s.pv} onChange={u("pv")} />
          <Field label="JV des minoritaires" hint="pour le goodwill complet" value={s.nci} onChange={u("nci")} />
        </Card>
        <button onClick={() => setS(GW_PRESET)} className="flex items-center gap-2 text-xs text-slate-500 hover:text-indigo-600"><RotateCcw size={14} /> Réinitialiser</button>
      </div>
      <div className="space-y-4">
        <Card title="Décomposition" icon={<Layers size={18} className="text-indigo-600" />} accent="indigo">
          {[["1. JV de l'actif net identifiable", X], [`2. Quote-part du groupe (${s.pct} %)`, qpG], [`3. Quote-part des minoritaires`, qpM], ["4. Coût d'acquisition", num(s.prix)]].map((r, i) => (
            <div key={i} className="flex justify-between py-1.5 text-sm text-slate-600"><span>{r[0]}</span><span className="tabular-nums">{fmt(r[1])}</span></div>
          ))}
        </Card>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
          <div className="text-xs font-semibold uppercase text-indigo-500">Méthode partielle (Swiss GAAP usuel)</div>
          <div className="flex justify-between items-baseline mt-1"><span className="text-sm text-indigo-800">Goodwill</span><span className={`text-2xl font-bold tabular-nums ${badwill ? "text-rose-600" : "text-indigo-700"}`}>{fmt(gwPart)}</span></div>
          <div className="flex justify-between text-xs text-indigo-700 mt-1"><span>Intérêts minoritaires</span><span className="tabular-nums font-semibold">{fmt(qpM)}</span></div>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="text-xs font-semibold uppercase text-emerald-600">Méthode complète (option IFRS)</div>
          <div className="flex justify-between items-baseline mt-1"><span className="text-sm text-emerald-800">Goodwill</span><span className="text-2xl font-bold tabular-nums text-emerald-700">{fmt(gwFull)}</span></div>
          <div className="flex justify-between text-xs text-emerald-700 mt-1"><span>Minoritaires (JV)</span><span className="tabular-nums font-semibold">{fmt(num(s.nci))}</span></div>
          <div className="flex justify-between text-xs text-emerald-700 mt-1 pt-1 border-t border-emerald-200"><span>dont goodwill des minoritaires</span><span className="tabular-nums font-semibold">{fmt(gwFull - gwPart)}</span></div>
        </div>
        {badwill && <Note type="warn"><strong>Goodwill négatif (badwill)</strong> : le prix est inférieur à la JV acquise. En IFRS, l'écart est un produit immédiat après réexamen.</Note>}
        <Note type="info"><strong>Swiss GAAP RPC 30 :</strong> goodwill <strong>activé + amorti</strong> (usuel 5 ans, max 20) ou <strong>compensé avec les fonds propres</strong>. En IFRS, il reste à l'actif et n'est jamais amorti.</Note>
      </div>
    </div>
  );
}

/* ===================== chaînes : contrôle vs intérêt ===================== */
function ChainSchema({ mf, fpf, mpf }) {
  return (
    <svg viewBox="0 0 380 340" className="w-full max-w-xs mx-auto">
      <rect x="120" y="8" width="140" height="46" rx="8" fill="#4f46e5" />
      <text x="190" y="36" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Mère (M)</text>
      <line x1="190" y1="54" x2="190" y2="138" stroke="#818cf8" strokeWidth="2" />
      <rect x="156" y="86" width="68" height="20" rx="4" fill="#fff" stroke="#a5b4fc" />
      <text x="190" y="100" textAnchor="middle" fill="#4338ca" fontSize="11" fontWeight="700">{mf} %</text>
      <rect x="120" y="138" width="140" height="46" rx="8" fill="#6366f1" />
      <text x="190" y="166" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Filiale (F)</text>
      <line x1="190" y1="184" x2="190" y2="268" stroke="#818cf8" strokeWidth="2" />
      <rect x="156" y="216" width="68" height="20" rx="4" fill="#fff" stroke="#a5b4fc" />
      <text x="190" y="230" textAnchor="middle" fill="#4338ca" fontSize="11" fontWeight="700">{fpf} %</text>
      <rect x="120" y="268" width="140" height="46" rx="8" fill="#334155" />
      <text x="190" y="296" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Petite-fille (PF)</text>
      {mpf > 0 && (<>
        <path d="M 260 31 Q 360 170 260 291" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5" />
        <rect x="300" y="155" width="62" height="20" rx="4" fill="#fffbeb" stroke="#fcd34d" />
        <text x="331" y="169" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="700">{mpf} %</text>
      </>)}
    </svg>
  );
}
const CHAIN_PRESET = { mf: "80", fpf: "60", mpf: "0" };
function ChainTab() {
  const [s, setS] = useState(CHAIN_PRESET);
  const u = (k) => (v) => setS((p) => ({ ...p, [k]: v }));
  const mf = num(s.mf), fpf = num(s.fpf), mpf = num(s.mpf);
  const method = (p) => (p > 50 ? "Intégration globale" : p >= 20 ? "Mise en équivalence" : "Actif financier");
  const mColor = (p) => (p > 50 ? "text-indigo-700 bg-indigo-50" : p >= 20 ? "text-emerald-700 bg-emerald-50" : "text-slate-500 bg-slate-100");
  const controlF = mf > 50;
  const ctrlPF = mpf + (controlF ? fpf : 0);
  const intF = mf;
  const intPF = mpf + (mf / 100) * fpf;
  const broken = !controlF && fpf > 0;
  const diverge = Math.abs(ctrlPF - intPF) > 0.5;
  const rows = [{ e: "Filiale (F)", ctrl: mf, int: intF }, { e: "Petite-fille (PF)", ctrl: ctrlPF, int: intPF }];
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div className="space-y-4">
        <Card title="Chaîne de participation" icon={<Workflow size={18} className="text-indigo-600" />} accent="indigo">
          <ChainSchema mf={mf} fpf={fpf} mpf={mpf} />
        </Card>
        <Card title="Pourcentages détenus" icon={<Calculator size={18} className="text-indigo-600" />}>
          <Field label="M détient dans F" value={s.mf} onChange={u("mf")} suffix="%" />
          <Field label="F détient dans PF" value={s.fpf} onChange={u("fpf")} suffix="%" />
          <Field label="M détient directement dans PF" hint="participation directe (souvent 0)" value={s.mpf} onChange={u("mpf")} suffix="%" />
          <button onClick={() => setS(CHAIN_PRESET)} className="flex items-center gap-2 text-xs text-slate-500 hover:text-indigo-600 mt-3"><RotateCcw size={13} /> Réinitialiser</button>
        </Card>
      </div>
      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <Card accent="indigo"><div className="text-xs font-semibold uppercase text-indigo-500">% de contrôle</div><p className="text-xs text-slate-500 mt-1">Détermine la <strong>méthode</strong>. Binaire à chaque maillon : on additionne les droits de vote détenus directement et via les sociétés <strong>sous contrôle</strong>. Si un maillon n'est pas contrôlé, la chaîne se rompt.</p></Card>
          <Card accent="emerald"><div className="text-xs font-semibold uppercase text-emerald-600">% d'intérêt</div><p className="text-xs text-slate-500 mt-1">Détermine la <strong>part économique</strong> (quote-part des capitaux propres et du résultat). <strong>Multiplicatif</strong> le long de la chaîne.</p></Card>
        </div>
        <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm overflow-x-auto">
          <table className="w-full text-sm min-w-max">
            <thead><tr className="bg-slate-800 text-white text-left text-xs">
              <th className="px-3 py-2">Entité</th><th className="px-3 py-2 text-right">% contrôle</th><th className="px-3 py-2">Méthode</th><th className="px-3 py-2 text-right">% intérêt</th><th className="px-3 py-2 text-right">% minorit.</th>
            </tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-700">{r.e}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{fmt(r.ctrl)} %</td>
                  <td className="px-3 py-2"><span className={`text-xs px-2 py-0.5 rounded ${mColor(r.ctrl)}`}>{method(r.ctrl)}</span></td>
                  <td className="px-3 py-2 text-right tabular-nums">{fmt(r.int)} %</td>
                  <td className="px-3 py-2 text-right tabular-nums text-slate-400">{fmt(100 - r.int)} %</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!broken && diverge && <Note type="tip">Pour <strong>PF</strong> : % de contrôle = <strong>{fmt(ctrlPF)} %</strong> mais % d'intérêt = <strong>{fmt(intPF)} %</strong>. La <strong>méthode</strong> ({method(ctrlPF).toLowerCase()}) suit le contrôle ; le <strong>partage des capitaux propres</strong> (groupe {fmt(intPF)} % / minoritaires {fmt(100 - intPF)} %) suit l'intérêt.</Note>}
        {broken && <Note type="warn"><strong>Rupture de chaîne</strong> : M ne contrôle pas F ({fmt(mf)} % ≤ 50 %). Les {fmt(fpf)} % détenus par F dans PF ne s'ajoutent donc <strong>pas</strong> au contrôle de M sur PF. M ne conserve qu'un intérêt économique de {fmt(intPF)} % dans PF.</Note>}
        <Note type="info">On consolide les sous-groupes du bas vers le haut. Le contrôle peut exister avec un intérêt &lt; 50 % (ici {fmt(ctrlPF)} % de contrôle pour {fmt(intPF)} % d'intérêt) : d'où des intérêts minoritaires importants.</Note>
      </div>
    </div>
  );
}

/* ===================== compte de résultat consolidé ===================== */
const RES_PRESET = { pct: "80", caM: "2000", chargesM: "1700", caF: "1200", chargesF: "1050", vi: "400", marge: "20", amort: "16" };
function ResultatTab() {
  const [s, setS] = useState(RES_PRESET);
  const u = (k) => (v) => setS((p) => ({ ...p, [k]: v }));
  const pct = num(s.pct) / 100;
  const rM = num(s.caM) - num(s.chargesM);
  const rF = num(s.caF) - num(s.chargesF);
  const vi = num(s.vi), marge = num(s.marge), amort = num(s.amort);
  const caConso = num(s.caM) + num(s.caF) - vi;
  const chargesConso = num(s.chargesM) + num(s.chargesF) - vi + marge + amort;
  const resNet = caConso - chargesConso;
  const resMino = (1 - pct) * rF;
  const resGroupe = resNet - resMino;
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div className="space-y-4">
        <Card title="Comptes individuels & opérations internes" icon={<Receipt size={18} className="text-indigo-600" />}>
          <Field label="Pourcentage détenu dans la filiale" value={s.pct} onChange={u("pct")} suffix="%" />
          <div className="text-xs font-semibold text-slate-400 uppercase pt-2">Mère (résultat {fmt(rM)})</div>
          <Field label="Produits (chiffre d'affaires)" value={s.caM} onChange={u("caM")} />
          <Field label="Charges" value={s.chargesM} onChange={u("chargesM")} />
          <div className="text-xs font-semibold text-slate-400 uppercase pt-2">Filiale (résultat {fmt(rF)})</div>
          <Field label="Produits (chiffre d'affaires)" value={s.caF} onChange={u("caF")} />
          <Field label="Charges" value={s.chargesF} onChange={u("chargesF")} />
          <div className="text-xs font-semibold text-slate-400 uppercase pt-2">Retraitements</div>
          <Field label="Ventes internes (intragroupe)" hint="éliminées du CA et des charges" value={s.vi} onChange={u("vi")} />
          <Field label="Marge interne sur stock" hint="profit non réalisé" value={s.marge} onChange={u("marge")} />
          <Field label="Amortissement du goodwill" hint="Swiss GAAP ; 0 en IFRS" value={s.amort} onChange={u("amort")} />
          <button onClick={() => setS(RES_PRESET)} className="flex items-center gap-2 text-xs text-slate-500 hover:text-indigo-600 mt-3"><RotateCcw size={13} /> Réinitialiser</button>
        </Card>
      </div>
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="bg-slate-800 text-white px-4 py-2.5 font-semibold flex items-center gap-2"><Receipt size={16} /> Compte de résultat consolidé</div>
          <div className="p-4 text-sm space-y-1">
            <div className="flex justify-between py-1"><span className="text-slate-700">Produits (CA)</span><span className="tabular-nums font-medium">{fmt(caConso)}</span></div>
            <div className="flex justify-between text-xs text-slate-400 pl-3"><span>dont élimination des ventes internes</span><span className="tabular-nums">−{fmt(vi)}</span></div>
            <div className="flex justify-between py-1"><span className="text-slate-700">Charges</span><span className="tabular-nums font-medium">({fmt(chargesConso)})</span></div>
            <div className="flex justify-between text-xs text-slate-400 pl-3"><span>dont élimination des ventes internes</span><span className="tabular-nums">−{fmt(vi)}</span></div>
            <div className="flex justify-between text-xs text-slate-400 pl-3"><span>dont marge interne sur stock</span><span className="tabular-nums">+{fmt(marge)}</span></div>
            <div className="flex justify-between text-xs text-slate-400 pl-3"><span>dont amortissement du goodwill</span><span className="tabular-nums">+{fmt(amort)}</span></div>
            <div className="flex justify-between py-2 mt-1 border-t-2 border-slate-300 font-bold text-slate-900"><span>Résultat net consolidé</span><span className="tabular-nums">{fmt(resNet)}</span></div>
          </div>
        </div>
        <Card title="Partage du résultat net" icon={<GitBranch size={18} className="text-indigo-600" />} accent="indigo">
          <SplitBar left={resGroupe} right={resMino} lLabel="Part du groupe" rLabel="Part des minoritaires" lColor="indigo" rColor="amber" />
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="rounded-lg bg-indigo-50 p-3"><div className="text-xs text-indigo-600 font-medium">Attribuable aux propriétaires de la mère</div><div className="text-xl font-bold text-indigo-700 tabular-nums">{fmt(resGroupe)}</div></div>
            <div className="rounded-lg bg-amber-50 p-3"><div className="text-xs text-amber-700 font-medium">Attribuable aux minoritaires</div><div className="text-xl font-bold text-amber-700 tabular-nums">{fmt(resMino)}</div></div>
          </div>
        </Card>
        <Journal n="1" title="Élimination des ventes internes"
          lines={[{ compte: "Produits (ventes intragroupe)", debit: vi }, { compte: "Charges (achats intragroupe)", credit: vi }]}
          note="Sans impact sur le résultat, sauf la marge restant en stock, neutralisée séparément." />
        <Journal n="2" title="Affectation du résultat aux minoritaires"
          lines={[{ compte: "Résultat consolidé (part minoritaires)", debit: resMino }, { compte: "Intérêts minoritaires (bilan)", credit: resMino }]}
          note={`Les minoritaires reçoivent ${fmt(100 - num(s.pct))} % du résultat de la filiale, soit ${fmt(resMino)}.`} />
        <Note type="info">Lien avec le bilan : la <strong>part du groupe</strong> ({fmt(resGroupe)}) alimente les <strong>réserves consolidées</strong> ; la <strong>part des minoritaires</strong> ({fmt(resMino)}) s'ajoute aux <strong>intérêts minoritaires</strong>. Marge interne et amortissement du goodwill (goodwill partiel) ne réduisent que la part du groupe.</Note>
      </div>
    </div>
  );
}

/* ===================== feuille de consolidation ===================== */
function FeuilleTab({ d, c }) {
  const mActifs = num(d.mActifs), prix = num(d.prix), mCap = num(d.mCap), mRes = num(d.mRes), mDettes = num(d.mDettes);
  const fActifs = num(d.fActifs), fCap = num(d.fCap), fResClot = num(d.fResClot), fDettes = num(d.fDettes);
  const rows = [
    { lib: "Goodwill", m: 0, f: 0, r: c.gwActif, sec: "Actif" },
    { lib: "Titres de participation", m: prix, f: 0, r: -prix, sec: "Actif" },
    { lib: "Immo. — écart d'évaluation", m: 0, f: 0, r: c.ecart, sec: "Actif" },
    { lib: "Autres actifs", m: mActifs, f: fActifs, r: -c.ic - c.marge, sec: "Actif" },
    { lib: "Capital", m: mCap, f: fCap, r: -fCap, sec: "Passif" },
    { lib: "Réserves", m: mRes, f: fResClot, r: c.resConsoFinal - (mRes + fResClot), sec: "Passif" },
    { lib: "Intérêts minoritaires", m: 0, f: 0, r: c.nci, sec: "Passif" },
    ...(c.DTL > 0 ? [{ lib: "Impôt différé passif", m: 0, f: 0, r: c.DTL, sec: "Passif" }] : []),
    { lib: "Dettes", m: mDettes, f: fDettes, r: -c.ic, sec: "Passif" },
  ];
  const actif = rows.filter((x) => x.sec === "Actif");
  const passif = rows.filter((x) => x.sec === "Passif");
  const sum = (arr, k) => arr.reduce((a, x) => a + (k === "cumul" ? x.m + x.f : k === "conso" ? x.m + x.f + x.r : x[k]), 0);
  const sgn = (n) => (Math.round(n) === 0 ? "—" : n > 0 ? "+" + fmt(n) : fmt(n));
  const sgnCls = (n) => (Math.round(n) === 0 ? "text-slate-300" : n > 0 ? "text-emerald-600" : "text-rose-600");
  const Section = ({ title, list }) => (
    <>
      <tr className="bg-slate-100"><td colSpan={6} className="px-3 py-1 text-xs font-bold uppercase text-slate-500">{title}</td></tr>
      {list.map((x, i) => (
        <tr key={i} className="border-t border-slate-100">
          <td className="px-3 py-1.5 text-slate-700">{x.lib}</td>
          <td className="px-3 py-1.5 text-right tabular-nums text-slate-500">{x.m ? fmt(x.m) : "—"}</td>
          <td className="px-3 py-1.5 text-right tabular-nums text-slate-500">{x.f ? fmt(x.f) : "—"}</td>
          <td className="px-3 py-1.5 text-right tabular-nums text-slate-600">{fmt(x.m + x.f)}</td>
          <td className={`px-3 py-1.5 text-right tabular-nums font-medium ${sgnCls(x.r)}`}>{sgn(x.r)}</td>
          <td className="px-3 py-1.5 text-right tabular-nums font-semibold text-slate-900">{fmt(x.m + x.f + x.r)}</td>
        </tr>
      ))}
      <tr className="bg-slate-50 font-bold text-slate-800 border-t border-slate-200">
        <td className="px-3 py-1.5">Total {title.toLowerCase()}</td>
        <td className="px-3 py-1.5 text-right tabular-nums">{fmt(sum(list, "m"))}</td>
        <td className="px-3 py-1.5 text-right tabular-nums">{fmt(sum(list, "f"))}</td>
        <td className="px-3 py-1.5 text-right tabular-nums">{fmt(sum(list, "cumul"))}</td>
        <td className="px-3 py-1.5 text-right tabular-nums">{sgn(sum(list, "r"))}</td>
        <td className="px-3 py-1.5 text-right tabular-nums">{fmt(sum(list, "conso"))}</td>
      </tr>
    </>
  );
  return (
    <div className="space-y-4">
      <Note type="info">La <strong>feuille de consolidation</strong> reprend l'exemple de l'assistant. Lis-la de gauche à droite : comptes individuels → <strong>cumul</strong> (Mère + Filiale) → <strong>retraitements & éliminations</strong> (écart d'évaluation, élimination des titres, partage des capitaux propres, créances/dettes et marge internes) → <strong>bilan consolidé</strong>.</Note>
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-max">
          <thead>
            <tr className="bg-slate-800 text-white text-xs">
              <th className="px-3 py-2 text-left">Compte</th>
              <th className="px-3 py-2 text-right">Mère</th>
              <th className="px-3 py-2 text-right">Filiale</th>
              <th className="px-3 py-2 text-right">Cumul</th>
              <th className="px-3 py-2 text-right">Retr. & élim.</th>
              <th className="px-3 py-2 text-right">Consolidé</th>
            </tr>
          </thead>
          <tbody>
            <Section title="Actif" list={actif} />
            <Section title="Passif" list={passif} />
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between flex-wrap gap-2 bg-white rounded-xl border border-slate-200 p-3">
        <span className="text-sm text-slate-600">Équilibre du bilan consolidé</span>
        <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${c.okBilan ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{c.okBilan ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}Actif {fmt(c.totActif)} = Passif {fmt(c.totPassif)}</span>
      </div>
      <Note type="tip">La colonne « Retr. & élim. » est un ensemble d'<strong>écritures équilibrées</strong> (total des débits = total des crédits). Change les données dans l'onglet « Assistant pas à pas » ou ses options (goodwill complet, compensation, impôt différé) : cette feuille se met à jour automatiquement.</Note>
    </div>
  );
}

/* ===================== groupe multi-sociétés ===================== */
const MULTI_PRESET = { f1: "70", f2: "50", f3: "30", pf: "60" };
const MCOL = { "Intégration globale": "#4f46e5", "Mise en équivalence": "#059669", "Intégration proportionnelle": "#d97706", "Actif financier": "#64748b", "—": "#94a3b8" };
function MultiSchema({ f1, f2, f3, pf, colorOf }) {
  return (
    <svg viewBox="0 0 600 350" className="w-full">
      <rect x="240" y="10" width="120" height="46" rx="8" fill="#1e293b" />
      <text x="300" y="33" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Mère (M)</text>
      <text x="300" y="48" textAnchor="middle" fill="#cbd5e1" fontSize="9">Consolidante</text>
      <line x1="300" y1="56" x2="100" y2="136" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="300" y1="56" x2="300" y2="136" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="300" y1="56" x2="500" y2="136" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="168" y="86" width="50" height="18" rx="3" fill="#fff" stroke="#cbd5e1" /><text x="193" y="99" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{f1} %</text>
      <rect x="276" y="86" width="50" height="18" rx="3" fill="#fff" stroke="#cbd5e1" /><text x="301" y="99" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{f2} %</text>
      <rect x="384" y="86" width="50" height="18" rx="3" fill="#fff" stroke="#cbd5e1" /><text x="409" y="99" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{f3} %</text>
      <rect x="40" y="136" width="120" height="48" rx="8" fill={colorOf("F1")} /><text x="100" y="159" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Filiale F1</text><text x="100" y="174" textAnchor="middle" fill="#fff" fontSize="9" opacity="0.85">contrôle exclusif</text>
      <rect x="240" y="136" width="120" height="48" rx="8" fill={colorOf("F2")} /><text x="300" y="159" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Coentreprise F2</text><text x="300" y="174" textAnchor="middle" fill="#fff" fontSize="9" opacity="0.85">contrôle conjoint</text>
      <rect x="440" y="136" width="120" height="48" rx="8" fill={colorOf("F3")} /><text x="500" y="159" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Associée F3</text><text x="500" y="174" textAnchor="middle" fill="#fff" fontSize="9" opacity="0.85">influence notable</text>
      <line x1="100" y1="184" x2="100" y2="266" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="75" y="216" width="50" height="18" rx="3" fill="#fff" stroke="#cbd5e1" /><text x="100" y="229" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{pf} %</text>
      <rect x="40" y="266" width="120" height="48" rx="8" fill={colorOf("PF")} /><text x="100" y="289" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Petite-fille PF</text><text x="100" y="304" textAnchor="middle" fill="#fff" fontSize="9" opacity="0.85">détenue via F1</text>
    </svg>
  );
}
function MultiTab() {
  const [s, setS] = useState(MULTI_PRESET);
  const [ref, setRef] = useState("swissgaap");
  const u = (k) => (v) => setS((p) => ({ ...p, [k]: v }));
  const f1 = num(s.f1), f2 = num(s.f2), f3 = num(s.f3), pf = num(s.pf);
  const ctrlF1 = f1 > 50;
  const methodF1 = f1 > 50 ? "Intégration globale" : f1 >= 20 ? "Mise en équivalence" : "Actif financier";
  const methodF2 = ref === "ifrs" ? "Mise en équivalence" : "Intégration proportionnelle";
  const methodF3 = f3 >= 20 ? "Mise en équivalence" : "Actif financier";
  const methodPF = ctrlF1 ? (pf > 50 ? "Intégration globale" : pf >= 20 ? "Mise en équivalence" : "Actif financier") : "—";
  const intPF = (f1 / 100) * pf;
  const entities = { F1: methodF1, F2: methodF2, F3: methodF3, PF: methodPF };
  const colorOf = (e) => MCOL[entities[e]] || "#64748b";
  const badge = (m) => {
    const cl = { "Intégration globale": "bg-indigo-100 text-indigo-700", "Mise en équivalence": "bg-emerald-100 text-emerald-700", "Intégration proportionnelle": "bg-amber-100 text-amber-700", "Actif financier": "bg-slate-100 text-slate-500", "—": "bg-slate-100 text-slate-400" }[m];
    return <span className={`text-xs px-2 py-0.5 rounded whitespace-nowrap ${cl}`}>{m}</span>;
  };
  const auBilan = (m) => ({
    "Intégration globale": "100 % des actifs/passifs + minoritaires",
    "Mise en équivalence": "une seule ligne (quote-part d'actif net)",
    "Intégration proportionnelle": "quote-part de chaque actif/passif",
    "Actif financier": "titre évalué à la juste valeur",
    "—": "non consolidée",
  }[m]);
  const table = [
    { e: "Filiale F1", role: "Contrôle exclusif", det: `${fmt(f1)} %`, m: methodF1 },
    { e: "Petite-fille PF", role: ctrlF1 ? "Contrôle indirect via F1" : "Chaîne rompue", det: `${fmt(pf)} % via F1`, m: methodPF },
    { e: "Coentreprise F2", role: "Contrôle conjoint", det: `${fmt(f2)} %`, m: methodF2 },
    { e: "Associée F3", role: "Influence notable", det: `${fmt(f3)} %`, m: methodF3 },
  ];
  const StepCard = ({ n, title, children }) => (
    <Card title={title} icon={<span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center shrink-0">{n}</span>}>{children}</Card>
  );
  return (
    <div className="space-y-5">
      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Schéma du groupe" icon={<Boxes size={18} className="text-indigo-600" />} accent="indigo">
          <MultiSchema f1={f1} f2={f2} f3={f3} pf={pf} colorOf={colorOf} />
          <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center mt-2 text-xs text-slate-500">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: "#4f46e5" }} />Intégration globale</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: "#059669" }} />Mise en équivalence</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: "#d97706" }} />Proportionnelle</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: "#64748b" }} />Actif financier</span>
          </div>
        </Card>
        <Card title="Pourcentages & référentiel" icon={<Calculator size={18} className="text-indigo-600" />}>
          <Field label="M dans Filiale F1" value={s.f1} onChange={u("f1")} suffix="%" />
          <Field label="F1 dans Petite-fille PF" value={s.pf} onChange={u("pf")} suffix="%" />
          <Field label="M dans Coentreprise F2" value={s.f2} onChange={u("f2")} suffix="%" />
          <Field label="M dans Associée F3" value={s.f3} onChange={u("f3")} suffix="%" />
          <div className="flex items-center gap-2 pt-3">
            <span className="text-xs text-slate-500">Référentiel :</span>
            <div className="flex rounded-lg border border-slate-300 overflow-hidden text-xs">
              <button onClick={() => setRef("ifrs")} className={`px-3 py-1 ${ref === "ifrs" ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>IFRS</button>
              <button onClick={() => setRef("swissgaap")} className={`px-3 py-1 ${ref === "swissgaap" ? "bg-red-600 text-white" : "bg-white text-slate-600"}`}>Swiss GAAP</button>
            </div>
          </div>
          <Note type="info">F2 est une coentreprise (contrôle conjoint <strong>contractuel</strong>) : en IFRS → mise en équivalence ; en Swiss GAAP → intégration proportionnelle. Change le référentiel pour voir l'effet sur le schéma.</Note>
        </Card>
      </div>

      <StepCard n="1" title="Étape 1 — Délimiter le périmètre et choisir la méthode">
        <div className="rounded-lg border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm min-w-max">
            <thead><tr className="bg-slate-800 text-white text-xs">
              <th className="px-3 py-2 text-left">Entité</th><th className="px-3 py-2 text-left">Lien</th><th className="px-3 py-2 text-right">Détention</th><th className="px-3 py-2 text-left">Méthode</th><th className="px-3 py-2 text-left">Au bilan consolidé</th>
            </tr></thead>
            <tbody>
              {table.map((r, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-700 whitespace-nowrap">{r.e}</td>
                  <td className="px-3 py-2 text-slate-500 text-xs whitespace-nowrap">{r.role}</td>
                  <td className="px-3 py-2 text-right tabular-nums whitespace-nowrap">{r.det}</td>
                  <td className="px-3 py-2">{badge(r.m)}</td>
                  <td className="px-3 py-2 text-xs text-slate-500">{auBilan(r.m)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </StepCard>

      <StepCard n="2" title="Étape 2 — Distinguer % de contrôle et % d'intérêt">
        <p className="text-sm text-slate-600">Le <strong>contrôle</strong> (binaire à chaque maillon) fixe la méthode ; l'<strong>intérêt</strong> (multiplicatif) fixe la quote-part du groupe. Le cas le plus subtil est la petite-fille PF, détenue indirectement.</p>
        <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
          <div className="flex justify-between py-1"><span className="text-slate-600">PF — % de contrôle</span><span className="tabular-nums font-semibold">{ctrlF1 ? fmt(pf) : 0} %</span></div>
          <div className="flex justify-between py-1"><span className="text-slate-600">PF — % d'intérêt</span><span className="tabular-nums font-semibold">{fmt(intPF)} %</span></div>
          <div className="text-xs text-slate-500 mt-1">{ctrlF1 ? `M contrôle F1 (${fmt(f1)} %), donc contrôle PF via F1 → intégration globale. Mais le groupe n'en détient économiquement que ${fmt(f1)} % × ${fmt(pf)} % = ${fmt(intPF)} %.` : `M ne contrôle pas F1 : la chaîne se rompt et PF n'est pas intégrée via F1.`}</div>
        </div>
      </StepCard>

      <StepCard n="3" title="Étape 3 — Consolider du bas vers le haut">
        <ol className="text-sm text-slate-600 space-y-2">
          <li className="flex gap-2"><span className="font-bold text-indigo-500">a.</span><span>Intégrer d'abord <strong>PF dans F1</strong> (sous-groupe), en isolant les minoritaires de PF.</span></li>
          <li className="flex gap-2"><span className="font-bold text-indigo-500">b.</span><span>Intégrer <strong>F1 (incluant PF) dans M</strong>, en dégageant le goodwill et les minoritaires de F1.</span></li>
          <li className="flex gap-2"><span className="font-bold text-indigo-500">c.</span><span>Traiter <strong>F2</strong> par {methodF2.toLowerCase()} et <strong>F3</strong> par mise en équivalence.</span></li>
          <li className="flex gap-2"><span className="font-bold text-indigo-500">d.</span><span>Éliminer toutes les <strong>opérations intragroupe</strong> entre M, F1 et PF.</span></li>
        </ol>
      </StepCard>

      <StepCard n="4" title="Étape 4 — Lire le bilan du groupe">
        <ul className="text-sm text-slate-600 space-y-1.5">
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-indigo-400 shrink-0 mt-0.5" /><span><strong>F1 et PF</strong> apportent <strong>100 %</strong> de leurs actifs et passifs ; la part des autres actionnaires forme les <strong>intérêts minoritaires</strong>.</span></li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /><span><strong>F3</strong> apparaît en <strong>une seule ligne</strong> (participations mises en équivalence).</span></li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" /><span><strong>F2</strong> → {ref === "ifrs" ? "une seule ligne (mise en équivalence)" : `sa quote-part (${fmt(f2)} %) de chaque actif/passif, sans minoritaires`}.</span></li>
        </ul>
      </StepCard>
    </div>
  );
}

/* ===================== conversion en devises ===================== */
const CONV_PRESET = { actifs: "2500", dettes: "900", capital: "1000", reserves: "400", resultat: "200", histo: "0.90", moyen: "0.92", cloture: "0.95" };
function ConversionTab() {
  const [s, setS] = useState(CONV_PRESET);
  const u = (k) => (v) => setS((p) => ({ ...p, [k]: v }));
  const A = num(s.actifs), D = num(s.dettes), K = num(s.capital), R = num(s.reserves), Re = num(s.resultat);
  const histo = num(s.histo), moyen = num(s.moyen), clot = num(s.cloture);
  const netFC = A - D;
  const Ac = A * clot, Dc = D * clot, Kc = K * histo, Rc = R * histo, Rec = Re * moyen;
  const cta = netFC * clot - (Kc + Rc + Rec);
  const okFC = Math.abs(netFC - (K + R + Re)) < 0.5;
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div className="space-y-4">
        <Card title="Filiale étrangère (en devise locale)" icon={<Globe size={18} className="text-indigo-600" />}>
          <Field label="Actifs" value={s.actifs} onChange={u("actifs")} suffix="USD" />
          <Field label="Dettes" value={s.dettes} onChange={u("dettes")} suffix="USD" />
          <Field label="Capital" value={s.capital} onChange={u("capital")} suffix="USD" />
          <Field label="Réserves (ouverture)" value={s.reserves} onChange={u("reserves")} suffix="USD" />
          <Field label="Résultat de l'exercice" value={s.resultat} onChange={u("resultat")} suffix="USD" />
          {!okFC && <Note type="warn">Le bilan local ne boucle pas : Actifs − Dettes ({fmt(netFC)}) doit égaler Capital + Réserves + Résultat ({fmt(K + R + Re)}).</Note>}
        </Card>
        <Card title="Cours de change (1 USD = ? CHF)" icon={<Coins size={18} className="text-indigo-600" />}>
          <Field label="Cours historique (capital, réserves)" value={s.histo} onChange={u("histo")} suffix="CHF" />
          <Field label="Cours moyen (résultat)" value={s.moyen} onChange={u("moyen")} suffix="CHF" />
          <Field label="Cours de clôture (bilan)" value={s.cloture} onChange={u("cloture")} suffix="CHF" />
          <button onClick={() => setS(CONV_PRESET)} className="flex items-center gap-2 text-xs text-slate-500 hover:text-indigo-600 mt-3"><RotateCcw size={13} /> Réinitialiser</button>
        </Card>
      </div>
      <div className="space-y-4">
        <Note type="info">Règle : le <strong>bilan</strong> est converti au <strong>cours de clôture</strong>, le <strong>résultat</strong> au <strong>cours moyen</strong>, et les apports (<strong>capital</strong>) au cours historique. L'ajustement résiduel est l'<strong>écart de conversion</strong>, porté en capitaux propres (OCI), sans passer par le résultat.</Note>
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="bg-slate-800 text-white px-4 py-2.5 font-semibold flex items-center gap-2"><Globe size={16} /> Bilan converti (en CHF)</div>
          <div className="p-4 text-sm">
            <div className="text-xs font-semibold uppercase text-slate-400 mb-1">Actif</div>
            <div className="flex justify-between py-1"><span className="text-slate-700">Actifs (× clôture {s.cloture})</span><span className="tabular-nums">{fmt(Ac)}</span></div>
            <div className="flex justify-between py-1.5 border-t border-slate-200 font-bold text-slate-900"><span>Total actif</span><span className="tabular-nums">{fmt(Ac)}</span></div>
            <div className="text-xs font-semibold uppercase text-slate-400 mb-1 mt-3">Passif</div>
            <div className="flex justify-between py-1"><span className="text-slate-700">Capital (× histo {s.histo})</span><span className="tabular-nums">{fmt(Kc)}</span></div>
            <div className="flex justify-between py-1"><span className="text-slate-700">Réserves (× histo {s.histo})</span><span className="tabular-nums">{fmt(Rc)}</span></div>
            <div className="flex justify-between py-1"><span className="text-slate-700">Résultat (× moyen {s.moyen})</span><span className="tabular-nums">{fmt(Rec)}</span></div>
            <div className="flex justify-between py-1"><span className="text-indigo-700 font-medium">Écart de conversion (OCI)</span><span className={`tabular-nums font-semibold ${cta < 0 ? "text-rose-600" : "text-indigo-700"}`}>{fmt(cta)}</span></div>
            <div className="flex justify-between py-1"><span className="text-slate-700">Dettes (× clôture {s.cloture})</span><span className="tabular-nums">{fmt(Dc)}</span></div>
            <div className="flex justify-between py-1.5 border-t border-slate-200 font-bold text-slate-900"><span>Total passif</span><span className="tabular-nums">{fmt(Kc + Rc + Rec + cta + Dc)}</span></div>
          </div>
        </div>
        <Note type="tip">L'écart de conversion ({fmt(cta)}) vient du décalage : les actifs nets sont convertis au cours de clôture ({fmt(netFC * clot)}) alors que les capitaux propres le sont à des cours différents ({fmt(Kc + Rc + Rec)}). Il s'accumule en capitaux propres et n'affecte le résultat qu'au moment de la cession de la filiale.</Note>
      </div>
    </div>
  );
}

/* ===================== vie du périmètre ===================== */
const STEP_PRESET = { ancPct: "30", ancVC: "250", ancFV: "300", prix: "420", jvNet: "900", jvNci: "280", newPct: "70" };
const LOC_PRESET = { netAssets: "1000", goodwill: "100", nci: "200", proceeds: "700", fvRetained: "400" };
function PerimetreTab() {
  const [tab, setTab] = useState("step");
  const [a, setA] = useState(STEP_PRESET);
  const [b, setB] = useState(LOC_PRESET);
  const ua = (k) => (v) => setA((p) => ({ ...p, [k]: v }));
  const ub = (k) => (v) => setB((p) => ({ ...p, [k]: v }));
  const gainReeval = num(a.ancFV) - num(a.ancVC);
  const gwStep = num(a.ancFV) + num(a.prix) + num(a.jvNci) - num(a.jvNet);
  const gainCession = num(b.proceeds) + num(b.fvRetained) - (num(b.netAssets) + num(b.goodwill)) + num(b.nci);
  return (
    <div className="space-y-5">
      <div className="flex rounded-lg border border-slate-300 overflow-hidden text-sm max-w-md">
        <button onClick={() => setTab("step")} className={`flex-1 px-3 py-2 ${tab === "step" ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>Acquisition par étapes</button>
        <button onClick={() => setTab("loss")} className={`flex-1 px-3 py-2 ${tab === "loss" ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>Perte de contrôle</button>
      </div>
      {tab === "step" ? (
        <div className="grid lg:grid-cols-2 gap-5">
          <Card title="Prise de contrôle par étapes (IFRS 3)" icon={<Repeat size={18} className="text-indigo-600" />}>
            <Field label="Ancienne participation détenue" value={a.ancPct} onChange={ua("ancPct")} suffix="%" />
            <Field label="Valeur comptable de l'ancienne part" hint="en mise en équivalence" value={a.ancVC} onChange={ua("ancVC")} />
            <Field label="Juste valeur de l'ancienne part" hint="à la prise de contrôle" value={a.ancFV} onChange={ua("ancFV")} />
            <Field label="Prix payé pour la nouvelle tranche" value={a.prix} onChange={ua("prix")} />
            <Field label="JV de l'actif net identifiable" value={a.jvNet} onChange={ua("jvNet")} />
            <Field label="JV des minoritaires" value={a.jvNci} onChange={ua("jvNci")} />
          </Card>
          <div className="space-y-4">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <div className="text-xs font-semibold uppercase text-amber-600">Gain de réévaluation (au résultat)</div>
              <div className="text-2xl font-bold text-amber-700 tabular-nums">{fmt(gainReeval)}</div>
              <div className="text-xs text-amber-700 mt-1">JV de l'ancienne part {fmt(num(a.ancFV))} − valeur comptable {fmt(num(a.ancVC))}</div>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
              <div className="text-xs font-semibold uppercase text-indigo-600">Goodwill à la prise de contrôle</div>
              <div className="text-2xl font-bold text-indigo-700 tabular-nums">{fmt(gwStep)}</div>
              <div className="text-xs text-indigo-700 mt-1">(JV ancienne part + prix nouvelle tranche + JV minoritaires) − JV actif net</div>
            </div>
            <Note type="info">À la prise de contrôle, l'ancienne participation est <strong>réévaluée à la juste valeur</strong> ; l'écart avec sa valeur comptable passe en <strong>résultat</strong>. Le goodwill se calcule ensuite sur l'ensemble réévalué.</Note>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-5">
          <Card title="Perte de contrôle / déconsolidation" icon={<Repeat size={18} className="text-indigo-600" />}>
            <Field label="Actif net de la filiale (à la date)" value={b.netAssets} onChange={ub("netAssets")} />
            <Field label="Goodwill résiduel" value={b.goodwill} onChange={ub("goodwill")} />
            <Field label="Intérêts minoritaires" value={b.nci} onChange={ub("nci")} />
            <Field label="Produit de cession reçu" value={b.proceeds} onChange={ub("proceeds")} />
            <Field label="JV de la participation conservée" value={b.fvRetained} onChange={ub("fvRetained")} />
          </Card>
          <div className="space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="text-xs font-semibold uppercase text-emerald-600">Résultat de cession (au résultat)</div>
              <div className="text-2xl font-bold text-emerald-700 tabular-nums">{fmt(gainCession)}</div>
              <div className="text-xs text-emerald-700 mt-1">(Produit + JV part conservée) − (actif net + goodwill) + minoritaires</div>
            </div>
            <Note type="info">En perdant le contrôle, on <strong>décomptabilise</strong> tous les actifs/passifs, le goodwill et les minoritaires. La participation <strong>conservée est réévaluée à la juste valeur</strong>, qui devient sa nouvelle valeur d'entrée (mise en équivalence ou actif financier).</Note>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===================== dépréciation IAS 36 ===================== */
const IMP_PRESET = { vc: "1200", goodwill: "200", viu: "1050", fvlcd: "1000" };
function ImpairmentTab() {
  const [s, setS] = useState(IMP_PRESET);
  const u = (k) => (v) => setS((p) => ({ ...p, [k]: v }));
  const vc = num(s.vc), gw = num(s.goodwill), viu = num(s.viu), fvlcd = num(s.fvlcd);
  const recup = Math.max(viu, fvlcd);
  const perte = Math.max(0, vc - recup);
  const surGoodwill = Math.min(perte, gw);
  const surAutres = perte - surGoodwill;
  const deprec = perte > 0;
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <Card title="Unité génératrice de trésorerie (UGT)" icon={<TrendingDown size={18} className="text-indigo-600" />}>
        <Field label="Valeur comptable de l'UGT" hint="goodwill inclus" value={s.vc} onChange={u("vc")} />
        <Field label="dont goodwill" value={s.goodwill} onChange={u("goodwill")} />
        <Field label="Valeur d'utilité (VIU)" hint="flux futurs actualisés" value={s.viu} onChange={u("viu")} />
        <Field label="Juste valeur nette des coûts (FVLCD)" value={s.fvlcd} onChange={u("fvlcd")} />
        <button onClick={() => setS(IMP_PRESET)} className="flex items-center gap-2 text-xs text-slate-500 hover:text-indigo-600 mt-3"><RotateCcw size={13} /> Réinitialiser</button>
      </Card>
      <div className="space-y-4">
        <Card title="Test de dépréciation (IAS 36)" icon={<AlertTriangle size={18} className="text-indigo-600" />} accent="indigo">
          {[["Valeur recouvrable = max(VIU ; FVLCD)", recup], ["Valeur comptable", vc], ["Perte de valeur = max(0 ; VC − recouvrable)", perte]].map((r, i) => (
            <div key={i} className={`flex justify-between py-1.5 text-sm ${i === 2 ? "font-semibold border-t border-indigo-100 mt-1 pt-2 " + (deprec ? "text-rose-600" : "text-emerald-600") : "text-slate-600"}`}><span>{r[0]}</span><span className="tabular-nums">{fmt(r[1])}</span></div>
          ))}
        </Card>
        {deprec ? (
          <>
            <Card title="Affectation de la perte" icon={<Layers size={18} className="text-indigo-600" />}>
              <div className="flex justify-between py-1.5 text-sm text-slate-600"><span>1. Au goodwill (en priorité)</span><span className="tabular-nums">{fmt(surGoodwill)}</span></div>
              <div className="flex justify-between py-1.5 text-sm text-slate-600"><span>2. Au prorata des autres actifs</span><span className="tabular-nums">{fmt(surAutres)}</span></div>
              <div className="flex justify-between py-1.5 text-sm text-slate-700 border-t border-slate-100 mt-1 pt-2"><span>Goodwill après dépréciation</span><span className="tabular-nums font-semibold">{fmt(gw - surGoodwill)}</span></div>
            </Card>
            <Journal n="1" title="Comptabilisation de la dépréciation"
              lines={[{ compte: "Perte de valeur (résultat)", debit: perte }, { compte: "Goodwill", credit: surGoodwill }, ...(surAutres > 0 ? [{ compte: "Autres actifs de l'UGT", credit: surAutres }] : [])]}
              note="La perte s'impute d'abord sur le goodwill (jamais repris ensuite), puis au prorata des autres actifs de l'UGT." />
          </>
        ) : (
          <Note type="info">Pas de dépréciation : la valeur recouvrable ({fmt(recup)}) couvre la valeur comptable ({fmt(vc)}).</Note>
        )}
      </div>
    </div>
  );
}

/* ===================== cas particuliers d'éliminations ===================== */
const CESS_PRESET = { prix: "500", vnc: "400", duree: "5" };
const SENS_PRESET = { marge: "50", pct: "80" };
function CasParticuliersTab() {
  const [a, setA] = useState(CESS_PRESET);
  const [b, setB] = useState(SENS_PRESET);
  const ua = (k) => (v) => setA((p) => ({ ...p, [k]: v }));
  const ub = (k) => (v) => setB((p) => ({ ...p, [k]: v }));
  const pv = num(a.prix) - num(a.vnc);
  const reprise = num(a.duree) > 0 ? pv / num(a.duree) : 0;
  const pct = num(b.pct) / 100;
  const marge = num(b.marge);
  return (
    <div className="space-y-5">
      <Card title="Cession interne d'immobilisation" icon={<Layers size={18} className="text-indigo-600" />} accent="indigo">
        <div className="grid sm:grid-cols-3 gap-3">
          <Field label="Prix de cession interne" value={a.prix} onChange={ua("prix")} />
          <Field label="Valeur comptable (vendeur)" value={a.vnc} onChange={ua("vnc")} />
          <Field label="Durée d'amort. restante" value={a.duree} onChange={ua("duree")} suffix="ans" />
        </div>
        <div className="grid lg:grid-cols-2 gap-3 mt-3">
          <Journal n="1" title="Élimination de la plus-value interne"
            lines={[{ compte: "Résultat de cession (vendeur)", debit: pv }, { compte: "Immobilisation", credit: pv }]}
            note={`Plus-value interne ${fmt(pv)} (prix ${fmt(num(a.prix))} − VNC ${fmt(num(a.vnc))}) annulée : l'immobilisation revient à sa valeur d'origine pour le groupe.`} />
          <Journal n="2" title="Correction de l'amortissement (chaque année)"
            lines={[{ compte: "Amortissements (immobilisation)", debit: reprise }, { compte: "Résultat (dotation excédentaire reprise)", credit: reprise }]}
            note={`L'acheteur amortit sur ${fmt(num(a.prix))} au lieu de ${fmt(num(a.vnc))} : on reprend ${fmt(reprise)} par an, ce qui réalise progressivement la plus-value.`} />
        </div>
      </Card>
      <Card title="Vente ascendante vs descendante (marge sur stock)" icon={<Boxes size={18} className="text-indigo-600" />}>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label="Marge interne non réalisée" value={b.marge} onChange={ub("marge")} />
          <Field label="% détenu dans la filiale" value={b.pct} onChange={ub("pct")} suffix="%" />
        </div>
        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-3">
            <div className="text-xs font-semibold text-indigo-600">Vente descendante (mère → filiale)</div>
            <div className="text-sm text-indigo-800 mt-1">Imputée au <strong>groupe à 100 %</strong></div>
            <div className="flex justify-between text-xs text-indigo-700 mt-2"><span>Part groupe</span><span className="tabular-nums font-semibold">{fmt(marge)}</span></div>
            <div className="flex justify-between text-xs text-indigo-700"><span>Part minoritaires</span><span className="tabular-nums font-semibold">0</span></div>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
            <div className="text-xs font-semibold text-amber-600">Vente ascendante (filiale → mère)</div>
            <div className="text-sm text-amber-800 mt-1"><strong>Répartie</strong> (marge logée dans la filiale)</div>
            <div className="flex justify-between text-xs text-amber-700 mt-2"><span>Part groupe ({fmt(num(b.pct))} %)</span><span className="tabular-nums font-semibold">{fmt(marge * pct)}</span></div>
            <div className="flex justify-between text-xs text-amber-700"><span>Part minoritaires ({fmt(100 - num(b.pct))} %)</span><span className="tabular-nums font-semibold">{fmt(marge * (1 - pct))}</span></div>
          </div>
        </div>
        <Note type="info">La marge interne s'élimine toujours en totalité ; ce qui change, c'est <strong>qui la supporte</strong>. Vente descendante : le vendeur est la mère → 100 % groupe. Vente ascendante : le vendeur est la filiale → la part des minoritaires est aussi réduite.</Note>
      </Card>
    </div>
  );
}

/* ===================== quiz ===================== */
const QUIZ = [
  { q: "Une société détient 70 % des droits de vote d'une autre. Quelle méthode ?", o: ["Intégration globale", "Mise en équivalence", "Intégration proportionnelle"], a: 0, e: "Plus de 50 % = contrôle exclusif → intégration globale." },
  { q: "À partir de quel seuil présume-t-on une influence notable ?", o: ["10 %", "20 %", "50 %"], a: 1, e: "IAS 28 présume l'influence notable dès 20 % des droits de vote." },
  { q: "Le goodwill correspond à :", o: ["Prix payé − quote-part de la JV de l'actif net acquis", "La somme des réserves de la filiale", "Le capital de la filiale"], a: 0, e: "C'est l'excédent du prix sur la quote-part de juste valeur de l'actif net identifiable." },
  { q: "En IFRS, le goodwill est :", o: ["Amorti sur 5 ans", "Non amorti, avec test de dépréciation annuel", "Compensé avec les capitaux propres"], a: 1, e: "IFRS 3 / IAS 36 : pas d'amortissement, test de dépréciation annuel." },
  { q: "En Swiss GAAP RPC 30, le goodwill peut être :", o: ["Uniquement amorti", "Amorti OU compensé avec les fonds propres", "Ni amorti ni compensé"], a: 1, e: "RPC 30 offre les deux options ; la compensation exige une mention en annexe." },
  { q: "Une coentreprise (contrôle conjoint) en IFRS se traite par :", o: ["Intégration proportionnelle", "Mise en équivalence", "Intégration globale"], a: 1, e: "IFRS 11 : la coentreprise est mise en équivalence ; l'intégration proportionnelle est interdite." },
  { q: "Qu'est-ce qui détermine la méthode de consolidation ?", o: ["Le % d'intérêt", "Le % de contrôle", "Le chiffre d'affaires"], a: 1, e: "Le % de contrôle détermine la méthode ; le % d'intérêt détermine la quote-part économique." },
  { q: "Marge sur un stock vendu par la filiale à la mère (vente ascendante) :", o: ["N'est pas éliminée", "Éliminée à 100 % sur le groupe", "Éliminée et répartie entre groupe et minoritaires"], a: 2, e: "La marge est dans le résultat de la filiale → l'élimination touche aussi les minoritaires." },
  { q: "Un goodwill négatif (badwill) en IFRS est :", o: ["Inscrit en actif négatif", "Comptabilisé immédiatement en produit", "Amorti sur 20 ans"], a: 1, e: "Après réexamen des justes valeurs, le badwill est un gain immédiat au résultat." },
  { q: "Lors d'une prise de contrôle par étapes, l'ancienne participation est :", o: ["Maintenue à sa valeur comptable", "Réévaluée à la juste valeur (écart au résultat)", "Annulée sans impact"], a: 1, e: "IFRS 3 : réévaluation à la JV de la part antérieure, avec gain/perte au résultat." },
];
function QuizTab() {
  const [ans, setAns] = useState({});
  const score = QUIZ.reduce((n, q, i) => n + (ans[i] === q.a ? 1 : 0), 0);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white rounded-xl border border-slate-200 p-3">
        <span className="text-sm text-slate-600 flex items-center gap-2"><GraduationCap size={18} className="text-indigo-600" /> Score</span>
        <span className="text-lg font-bold text-indigo-700 tabular-nums">{score} / {QUIZ.length}</span>
      </div>
      {QUIZ.map((q, i) => (
        <Card key={i}>
          <div className="font-medium text-slate-800 text-sm mb-2"><span className="text-indigo-500 font-bold mr-1">{i + 1}.</span>{q.q}</div>
          <div className="space-y-1.5">
            {q.o.map((o, j) => {
              const chosen = ans[i] === j;
              const reveal = ans[i] !== undefined;
              const correct = j === q.a;
              let cls = "border-slate-200 hover:bg-slate-50 text-slate-700";
              if (reveal && correct) cls = "border-emerald-300 bg-emerald-50 text-emerald-800";
              else if (reveal && chosen && !correct) cls = "border-rose-300 bg-rose-50 text-rose-800";
              return (
                <button key={j} disabled={reveal} onClick={() => setAns((p) => ({ ...p, [i]: j }))} className={`w-full text-left text-sm rounded-lg border px-3 py-2 transition-colors ${cls}`}>
                  {o}{reveal && correct ? " ✓" : reveal && chosen && !correct ? " ✗" : ""}
                </button>
              );
            })}
          </div>
          {ans[i] !== undefined && <div className="mt-2 text-xs text-slate-500 bg-slate-50 rounded-lg p-2.5">{q.e}</div>}
        </Card>
      ))}
      <button onClick={() => setAns({})} className="flex items-center gap-2 text-xs text-slate-500 hover:text-indigo-600"><RotateCcw size={13} /> Recommencer le quiz</button>
    </div>
  );
}

/* ===================== wizard chooser ===================== */
function Chooser({ onPick }) {
  const opts = [
    { id: "exclusif", t: "Contrôle exclusif", s: "> 50 % des droits de vote", m: "Intégration globale", icon: <Building2 size={22} />, c: "indigo", d: "Le parcours complet : goodwill, partage des capitaux propres, minoritaires, éliminations, amortissement et bilan." },
    { id: "conjoint", t: "Contrôle conjoint", s: "≈ 50/50, accord contractuel", m: "Proportionnelle / équivalence", icon: <GitBranch size={22} />, c: "amber", d: "Coentreprise : mise en équivalence (IFRS) ou intégration proportionnelle (Swiss GAAP)." },
    { id: "notable", t: "Influence notable", s: "20 % à 50 %", m: "Mise en équivalence", icon: <Network size={22} />, c: "emerald", d: "Une seule ligne au bilan, valorisée à la quote-part d'actif net ajustée du résultat." },
  ];
  const cl = { indigo: "hover:border-indigo-400 hover:bg-indigo-50", amber: "hover:border-amber-400 hover:bg-amber-50", emerald: "hover:border-emerald-400 hover:bg-emerald-50" };
  const ic = { indigo: "bg-indigo-100 text-indigo-600", amber: "bg-amber-100 text-amber-600", emerald: "bg-emerald-100 text-emerald-600" };
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-lg font-bold text-slate-800">Quel type de contrôle exerce la société mère ?</h2>
        <p className="text-sm text-slate-500 mt-1">Il détermine la méthode et le déroulé des étapes. Besoin d'une définition ? Onglet « Glossaire ».</p>
      </div>
      <div className="space-y-3">
        {opts.map((o) => (
          <button key={o.id} onClick={() => onPick(o.id)} className={`w-full text-left rounded-xl border-2 border-slate-200 bg-white p-4 flex items-start gap-4 transition-colors ${cl[o.c]}`}>
            <span className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${ic[o.c]}`}>{o.icon}</span>
            <span className="flex-1">
              <span className="flex items-center justify-between"><span className="font-bold text-slate-800">{o.t}</span><span className="text-xs font-medium text-slate-400">{o.s}</span></span>
              <span className="block text-sm font-medium text-slate-600 mt-0.5">→ {o.m}</span>
              <span className="block text-xs text-slate-500 mt-1 leading-relaxed">{o.d}</span>
            </span>
            <ArrowRight size={18} className="text-slate-300 mt-3 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ===================== MAIN ===================== */
const STEPS = {
  exclusif: ["Données & structure", "Retraitements", "Goodwill", "Partage des capitaux propres", "Éliminations intragroupe", "Sort du goodwill", "Bilan consolidé"],
  conjoint: ["Données", "IFRS vs Swiss GAAP", "Calcul proportionnel"],
  notable: ["Données", "Valeur d'équivalence", "Évolution & écriture", "Présentation"],
};

const STEP_NOTES = {
  exclusif: [
    {
      why: "On identifie d'abord la nature du lien. Ici la mère détient 80 % (> 50 %) : c'est un contrôle exclusif, qui impose l'intégration globale — on reprendra 100 % des actifs et passifs de la filiale, ligne à ligne.",
      impact: "Tout le bilan de la filiale entre dans le périmètre ; la part des autres actionnaires (20 %) sera isolée au passif en intérêts minoritaires. À ce stade aucun montant n'est encore retraité.",
      diff: [
        { topic: "Comment définit-on le contrôle ?", ifrs: "IFRS 10 ne se limite pas à « plus de 50 % des voix ». Le contrôle suppose trois choses réunies : le pouvoir sur les activités qui comptent vraiment (les « activités pertinentes »), une exposition aux rendements variables (bénéfices comme pertes), et la capacité d'utiliser ce pouvoir pour influer sur ces rendements. On peut donc contrôler avec moins de 50 % si les autres actionnaires sont dispersés (contrôle de fait).", swiss: "RPC 30 retient une définition plus directe : il y a contrôle si l'on détient la majorité des droits de vote, ou si un autre élément (convention d'actionnaires, statuts, droit de nommer la direction) donne le pouvoir de décision.", note: "Dans les deux cas, contrôle = « je décide seul » → intégration globale. C'est le niveau de détail de la définition qui change, pas la conclusion." },
        { topic: "Quelle méthode applique-t-on ?", ifrs: "Dès qu'il y a contrôle exclusif, l'intégration globale est obligatoire : on additionne 100 % des actifs et passifs de la filiale, même si on n'en détient que 80 %.", swiss: "Identique : contrôle exclusif → intégration globale, reprise de 100 % des postes." },
        { topic: "Qui est obligé de consolider ?", ifrs: "Une société mère doit publier des comptes consolidés ; les dispenses sont rares (essentiellement un sous-groupe dont la maison mère ultime publie déjà des comptes IFRS).", swiss: "Le droit suisse (CO art. 963a) dispense les petits groupes tant qu'ils ne dépassent pas, deux exercices de suite, deux des trois seuils (total du bilan, chiffre d'affaires, effectif). Au-delà, la consolidation devient obligatoire.", note: "Question préalable « faut-il consolider ? » : les seuils de dispense suisses n'ont pas d'équivalent direct en IFRS." },
      ],
    },
    {
      why: "Avant tout cumul, on rend les comptes des filiales homogènes (mêmes méthodes que le groupe) et on réévalue les actifs et passifs identifiables à leur juste valeur à la date de prise de contrôle (PPA, purchase price allocation). L'exemple applique l'écart d'évaluation.",
      impact: "L'écart d'évaluation (net d'impôt différé) augmente l'actif net identifiable servant au calcul du goodwill et alimente les réserves de la filiale. Chaque retraitement d'homogénéité qui touche le résultat génère un impôt différé.",
      diff: [
        { topic: "Réévaluation des actifs à la juste valeur", ifrs: "À la prise de contrôle, on réévalue les actifs et passifs de la cible à leur juste valeur — pas seulement ceux déjà au bilan. IFRS 3 oblige à reconnaître les incorporels identifiables (marque, fichier clients, technologie) même s'ils n'y figuraient pas, ainsi que les passifs éventuels.", swiss: "RPC 30 réévalue aussi à la juste valeur, mais reconnaît en pratique moins d'incorporels séparés : on reste souvent plus proche des postes déjà comptabilisés chez la cible.", note: "Plus on identifie d'incorporels distincts, moins il reste de goodwill « non expliqué » au final." },
        { topic: "Contrats de location (leasing)", ifrs: "IFRS 16 met TOUS les contrats de location au bilan du locataire : un actif « droit d'utilisation » en face d'une dette de loyer. Il n'y a plus de location hors bilan.", swiss: "Pas d'équivalent à IFRS 16. RPC 13 garde la distinction classique : le leasing financier est activé, mais le leasing opérationnel reste une simple charge, hors bilan.", note: "À périmètre égal, un groupe IFRS affiche plus d'actifs ET plus de dettes qu'un groupe Swiss GAAP qui loue beaucoup." },
        { topic: "Impôt différé sur les retraitements", ifrs: "Toute réévaluation crée un écart entre la valeur comptable et la valeur fiscale → IAS 12 impose de constater un impôt différé sur cet écart (sauf sur le goodwill lui-même).", swiss: "Les impôts différés sont requis également ; l'approche est proche, avec des simplifications tolérées pour les plus petites entités.", note: "L'impôt différé réduit l'écart d'évaluation net, ce qui augmente mécaniquement le goodwill." },
      ],
    },
    {
      why: "Le goodwill mesure ce que la mère paie au-delà de la quote-part de juste valeur de l'actif net acquis : synergies attendues, capital humain, position de marché — des éléments qu'on ne peut pas inscrire un par un au bilan de la cible.",
      impact: "Selon la méthode et le référentiel, il ira à l'actif (IFRS, et Swiss GAAP option capitalisation) ou en diminution des fonds propres (Swiss GAAP option compensation). Un goodwill négatif (badwill) devient un produit.",
      diff: [
        { topic: "Méthode de goodwill et évaluation des minoritaires (NCI)", ifrs: "Deux options, au choix pour chaque acquisition. (1) Goodwill COMPLET : on évalue les minoritaires (NCI, les actionnaires hors groupe) à leur juste valeur ; le goodwill couvre alors 100 % de l'entreprise, part des minoritaires comprise. (2) Goodwill PARTIEL : on évalue les minoritaires à leur simple quote-part de l'actif net réévalué, et le goodwill ne porte que sur la part du groupe.", swiss: "Une seule possibilité : les minoritaires sont évalués à leur quote-part de l'actif net réévalué (méthode partielle). Le goodwill complet n'est pas autorisé.", note: "NCI = « non-controlling interests » = intérêts minoritaires. La méthode complète gonfle le goodwill ET les minoritaires du même montant (la part des minoritaires dans le goodwill) ; la part du groupe, elle, ne change pas. Les deux chiffres sont affichés côte à côte plus haut dans cette étape." },
        { topic: "Goodwill négatif (badwill)", ifrs: "Si le prix payé est inférieur à la quote-part de juste valeur acquise (bonne affaire), IFRS 3 demande d'abord de revérifier les justes valeurs ; si l'écart négatif subsiste, il est comptabilisé immédiatement en produit dans le résultat (« bargain purchase »).", swiss: "Le badwill est traité selon l'option de goodwill retenue par le groupe ; il ne se traduit pas systématiquement par un produit immédiat.", note: "Un goodwill négatif n'est jamais un actif négatif : il devient un gain (IFRS) ou ajuste les réserves/fonds propres selon l'option suisse." },
      ],
    },
    {
      why: "On élimine les titres de la mère contre la quote-part des capitaux propres de la filiale à la date d'acquisition, puis on partage les résultats accumulés depuis : la part du groupe rejoint les réserves consolidées, celle des autres actionnaires forme les intérêts minoritaires.",
      impact: "Les titres disparaissent, le capital consolidé se réduit à celui de la mère, les réserves consolidées intègrent la quote-part groupe des résultats post-acquisition, et les NCI apparaissent au passif.",
      diff: [
        { topic: "Montant de départ des minoritaires", ifrs: "Il découle de la méthode choisie à l'étape goodwill : minoritaires à leur juste valeur (méthode complète) ou à leur quote-part d'actif net réévalué (méthode partielle).", swiss: "Toujours à la quote-part d'actif net réévalué.", note: "On part de ce montant à l'acquisition, puis on y ajoute la quote-part des minoritaires dans les résultats générés depuis." },
        { topic: "Où figurent les minoritaires au bilan ?", ifrs: "Dans les capitaux propres consolidés (et non dans les dettes), sur une ligne distincte de la part du groupe (IAS 1 / IFRS 10).", swiss: "Même présentation : poste distinct à l'intérieur des fonds propres.", note: "Point de convergence : les minoritaires sont des « copropriétaires » du groupe, pas des créanciers." },
      ],
    },
    {
      why: "Après le cumul, les opérations internes sont comptées en double. On neutralise les créances/dettes réciproques, les produits/charges internes et surtout les marges internes non réalisées (profit sur un bien encore détenu dans le groupe).",
      impact: "Le bilan et le compte de résultat ne montrent plus que les flux réalisés avec l'extérieur. La marge interne éliminée réduit le stock et les réserves/résultat.",
      diff: [
        { topic: "Principe d'élimination", ifrs: "Élimination en totalité des opérations internes : soldes réciproques (créances/dettes), flux réciproques (ventes/achats, intérêts, loyers) et résultats internes non encore réalisés vis-à-vis de l'extérieur (IFRS 10).", swiss: "Même principe d'élimination intégrale des opérations intragroupe (RPC 30)." },
        { topic: "Sens de la vente interne (ascendante vs descendante)", ifrs: "Vente descendante (mère → filiale) : la marge non réalisée est 100 % au groupe. Vente ascendante (filiale → mère) : la marge est partagée entre le groupe et les minoritaires, au prorata de la détention.", swiss: "Même logique de partage entre groupe et minoritaires selon le sens.", note: "Cet outil modélise la vente descendante (marge 100 % groupe). En ascendante, une part de la marge irait aux minoritaires." },
        { topic: "Impôt différé sur la marge interne", ifrs: "Éliminer une marge non réalisée modifie le résultat consolidé par rapport au résultat fiscal → IAS 12 impose un impôt différé (un actif d'impôt différé) sur cette marge.", swiss: "Impôt différé requis également ; parfois simplifié en pratique.", note: "Cet outil omet volontairement cet impôt différé sur la marge pour garder le bilan parfaitement équilibré (simplification assumée)." },
      ],
    },
    {
      why: "Après la première consolidation, le goodwill doit être suivi dans le temps. C'est la divergence la plus visible entre les deux référentiels.",
      impact: "En IFRS, aucune charge d'amortissement mais risque de dépréciation brutale ; en Swiss GAAP capitalisé, une charge récurrente pèse sur le résultat ; en Swiss GAAP compensé, les fonds propres sont diminués dès l'acquisition, sans charge ultérieure.",
      diff: [
        { topic: "Que devient le goodwill chaque année ?", ifrs: "Le goodwill reste à l'actif et n'est JAMAIS amorti. À la place, on teste sa valeur au moins une fois par an (test de dépréciation, IAS 36) : si la valeur recouvrable de l'unité qui le porte tombe sous sa valeur comptable, on enregistre une perte — irréversible.", swiss: "Deux options. Option A : on capitalise puis on amortit sur la durée d'utilité (usuellement 5 ans, maximum 20), avec test de dépréciation en complément. Option B : on le compense directement avec les fonds propres dès l'acquisition (il n'apparaît jamais à l'actif).", note: "C'est LA grande divergence : amortissement systématique (Suisse, option A) contre test de dépréciation seul (IFRS)." },
        { topic: "Effet sur le résultat", ifrs: "Aucune charge récurrente : le résultat n'est touché que le jour où un test de dépréciation échoue — d'où des résultats lisses, puis parfois une perte brutale.", swiss: "Option A : une charge d'amortissement pèse chaque année sur le résultat. Option B : aucune charge, mais des fonds propres plus faibles dès le départ.", note: "Même opération économique, profil de résultat très différent selon le référentiel et l'option." },
        { topic: "Information en annexe", ifrs: "L'annexe détaille les hypothèses et résultats du test de dépréciation (taux d'actualisation, projections de flux).", swiss: "Si l'option compensation est retenue, l'annexe doit indiquer l'effet THÉORIQUE qu'aurait eu une activation puis un amortissement, sur les fonds propres et le résultat.", note: "L'annexe suisse permet au lecteur de « refaire » l'effet d'un goodwill activé, même lorsqu'il a été compensé." },
      ],
    },
    {
      why: "On assemble tout : actifs et passifs cumulés, corrigés des écarts d'évaluation, du goodwill et des éliminations internes. Le bilan consolidé doit boucler.",
      impact: "Capital = mère seule ; réserves consolidées = réserves mère + part groupe des résultats post-acquisition − marges internes ; intérêts minoritaires au passif ; goodwill à l'actif (ou compensé selon l'option).",
      diff: [
        { topic: "Présentation du goodwill", ifrs: "À l'actif, à sa valeur d'origine (jamais amorti, éventuellement déprécié).", swiss: "À l'actif mais net des amortissements cumulés (option A), ou totalement absent du bilan (option B, compensé avec les fonds propres).", note: "Deux groupes identiques peuvent afficher un goodwill très différent — voire nul — selon le référentiel et l'option." },
        { topic: "Capitaux propres consolidés", ifrs: "Distinguent clairement la part du groupe et celle des minoritaires (IAS 1).", swiss: "Même séparation : les minoritaires forment un poste distinct des fonds propres." },
        { topic: "Niveau de détail des états", ifrs: "Présentation très encadrée (IAS 1) : jeu complet d'états financiers et annexes volumineuses.", swiss: "RPC : états plus concis et annexe plus légère, adaptés à des entreprises souvent plus petites.", note: "À information égale, un jeu de comptes IFRS est nettement plus volumineux qu'un jeu Swiss GAAP." },
      ],
    },
  ],
  notable: [
    {
      why: "Influence notable (en général 20 à 50 %, ou présence au conseil) : on participe aux décisions sans contrôler. La méthode est la mise en équivalence, qui ne fait apparaître qu'une seule ligne au bilan.",
      impact: "Aucun actif ni passif de l'entité n'entre dans le bilan consolidé ; on ne suit que la valeur des titres et la quote-part de résultat.",
      diff: [
        { topic: "Quelle méthode ?", ifrs: "Influence notable → mise en équivalence (IAS 28) : la participation tient en une seule ligne au bilan, réévaluée chaque année de la quote-part de résultat.", swiss: "Identique : mise en équivalence (RPC 30).", note: "Forte convergence : la mise en équivalence se pratique de la même façon dans les deux référentiels." },
        { topic: "À partir de quel seuil ?", ifrs: "L'influence notable est présumée dès 20 % des droits de vote ; cette présomption peut être renversée, ou au contraire confirmée sous 20 % (par exemple si l'on siège au conseil).", swiss: "Même seuil indicatif de 20 %, ou influence démontrée par d'autres moyens." },
      ],
    },
    {
      why: "On enregistre les titres à leur coût d'acquisition. Ce coût contient implicitement un goodwill (l'écart avec la quote-part d'actif net) qui, en mise en équivalence, n'est jamais isolé.",
      impact: "La valeur des titres n'est pas décomposée : pas de goodwill séparé à l'actif, donc pas de test de dépréciation sur un goodwill isolé — c'est la valeur d'équivalence globale qui est testée.",
      diff: [
        { topic: "Où est le goodwill ?", ifrs: "On ne détache pas de goodwill : il reste fondu dans la valeur comptable des titres et n'est pas amorti. La dépréciation se teste sur la valeur d'équivalence GLOBALE, pas sur un goodwill isolé (IAS 28 / IAS 36).", swiss: "Goodwill également fondu dans les titres ; certaines entités l'amortissent si leur politique générale prévoit d'amortir le goodwill.", note: "En mise en équivalence, pas de ligne « goodwill » au bilan : c'est la valeur des titres, prise en bloc, qui peut être dépréciée." },
        { topic: "Si l'associée fait des pertes", ifrs: "La valeur d'équivalence est ramenée au plus à zéro ; on ne descend pas en négatif, sauf si la mère s'est engagée à combler les pertes.", swiss: "Traitement comparable." },
      ],
    },
    {
      why: "Chaque exercice, la valeur des titres mis en équivalence évolue de la quote-part du résultat de l'entité (et diminue des dividendes reçus, ici nuls).",
      impact: "La quote-part de résultat alimente les réserves consolidées et fait croître la valeur d'équivalence ; aucune ligne d'actif/passif de l'entité n'apparaît.",
      diff: [
        { topic: "Quote-part de résultat", ifrs: "Chaque année, la quote-part du résultat de l'associée est reconnue sur une ligne dédiée du compte de résultat (« quote-part de résultat des entreprises associées ») et augmente la valeur des titres.", swiss: "Même mécanique et même présentation." },
        { topic: "Dividendes reçus de l'associée", ifrs: "Un dividende reçu n'est PAS un produit : il vient en diminution de la valeur des titres (on encaisse une partie de la quote-part déjà comptabilisée).", swiss: "Même traitement.", note: "Logique clé de la MEE : le produit, c'est la quote-part de résultat ; le dividende n'est qu'un encaissement qui réduit la valeur des titres." },
      ],
    },
    {
      why: "Dans les comptes consolidés, l'associée tient en deux lignes : une au bilan (participations mises en équivalence) et une au compte de résultat (quote-part de résultat).",
      impact: "Le total du bilan n'intègre ni les actifs ni les dettes de l'associée : l'effet de taille est très différent d'une intégration globale, pour une part économique pourtant identique.",
      diff: [
        { topic: "Présentation au bilan", ifrs: "Une seule ligne « participations mises en équivalence » dans les actifs non courants — aucun actif ni dette de l'associée n'est repris.", swiss: "Une ligne équivalente parmi les immobilisations financières.", note: "À part économique identique, le total du bilan est bien plus petit qu'en intégration globale : on ne consolide qu'une ligne." },
        { topic: "Autres éléments du résultat global (OCI)", ifrs: "On reprend aussi la quote-part des « autres éléments du résultat global » (OCI) de l'associée — écarts de réévaluation, de conversion… — directement en OCI du groupe.", swiss: "RPC n'a pas de mécanique OCI aussi développée : cette reprise est plus limitée.", note: "Sujet technique : l'OCI existe surtout en IFRS ; en Swiss GAAP, peu de variations transitent par les capitaux propres." },
      ],
    },
  ],
  conjoint: [
    {
      why: "Contrôle conjoint : les décisions clés exigent l'accord unanime des partenaires. C'est ici que les deux référentiels divergent le plus.",
      impact: "Selon le référentiel, on reprendra soit une quote-part de chaque poste de la coentreprise (Swiss GAAP), soit une seule ligne de mise en équivalence (IFRS).",
      diff: [
        { topic: "Coentreprise (droits sur l'actif net)", ifrs: "Une coentreprise donne des droits sur l'ACTIF NET de la structure commune. IFRS 11 impose alors la mise en équivalence ; l'intégration proportionnelle a été supprimée en 2013.", swiss: "RPC 30 laisse le choix : intégration proportionnelle (on reprend sa quote-part de chaque poste) OU mise en équivalence.", note: "C'est ici que les deux référentiels divergent le plus : en IFRS une seule ligne, en Swiss GAAP on peut reprendre une fraction de chaque actif/passif." },
        { topic: "Activité conjointe (droits et obligations directs)", ifrs: "Une « activité conjointe » donne des droits directs sur les ACTIFS et des obligations sur les PASSIFS (pas seulement sur l'actif net). On reprend alors directement sa quote-part d'actifs, de passifs, de produits et de charges (IFRS 11).", swiss: "Reprise de la quote-part également.", note: "Bien distinguer coentreprise (droits sur l'actif net) et activité conjointe (droits/obligations directs) : seule la première change de traitement entre IFRS et Swiss GAAP." },
      ],
    },
    {
      why: "On tranche le traitement : la qualification (coentreprise vs activité conjointe) et le référentiel décident de la méthode à appliquer.",
      impact: "En IFRS, une coentreprise tient en une ligne (MEE), bilan plus court ; en Swiss GAAP, on reprend la quote-part de chaque actif/passif, bilan plus long, mais sans intérêts minoritaires.",
      diff: [
        { topic: "Traitement d'une coentreprise", ifrs: "Mise en équivalence imposée ; l'intégration proportionnelle est interdite.", swiss: "Intégration proportionnelle OU mise en équivalence, au choix du groupe.", note: "Le même partenariat peut apparaître très différemment d'un référentiel à l'autre." },
        { topic: "Y a-t-il des intérêts minoritaires ?", ifrs: "Aucun minoritaire à présenter : la méthode à une ligne ne fait pas apparaître la part des autres partenaires.", swiss: "Aucun minoritaire non plus en proportionnel : on ne reprend QUE sa propre quote-part, il n'y a donc rien à isoler pour les autres.", note: "Contrairement à l'intégration globale, le contrôle conjoint ne génère jamais d'intérêts minoritaires." },
      ],
    },
    {
      why: "En intégration proportionnelle (Swiss GAAP), on additionne au bilan de la mère la seule quote-part de chaque poste de la coentreprise.",
      impact: "Pas d'intérêts minoritaires (on ne prend que sa part). En IFRS, ces mêmes postes ne figureraient pas : seule la valeur d'équivalence apparaîtrait.",
      diff: [
        { topic: "Comment le bilan reprend-il la coentreprise ?", ifrs: "Mise en équivalence : une seule ligne « participations mises en équivalence », pour la valeur nette de la participation.", swiss: "Intégration proportionnelle : on ajoute au bilan de la mère sa quote-part (le pourcentage détenu) de chaque actif et passif de la coentreprise.", note: "Même réalité économique, deux photographies du bilan radicalement différentes." },
        { topic: "Comparer un groupe suisse et un groupe IFRS", ifrs: "Le bilan n'est pas « gonflé » par la coentreprise : seule la valeur nette de la participation apparaît.", swiss: "Actifs et dettes plus élevés, puisqu'on y ajoute une fraction de ceux de la coentreprise.", note: "Pour comparer un groupe Swiss GAAP (proportionnel) à un groupe IFRS, il faut neutraliser cet effet de gonflement." },
      ],
    },
  ],
};

/* ===================== périmètre builder (IFRS) ===================== */
let _puid = 0;
const puid = () => `e${++_puid}`;
const PERIM_SPECIALS = [
  { v: "", l: "Détention simple" },
  { v: "accord", l: "Contrôle par accord / de fait (→ contrôle exclusif)" },
  { v: "conjoint", l: "Contrôle conjoint — coentreprise (→ MEE)" },
  { v: "conjoint_act", l: "Contrôle conjoint — activité conjointe (→ intégration partielle)" },
  { v: "influence", l: "Influence notable forcée (ex. siège au conseil, < 20 %)" },
];
function pctFmt(n) {
  if (n === null || n === undefined || isNaN(n)) return "–";
  const r = Math.round(n * 100) / 100;
  return r.toFixed(2).replace(/\.?0+$/, "") + " %";
}
function computePerimetre(entities, headId, holdings) {
  const counted = (h, ctrl) => h.from === headId || ctrl.has(h.from);
  const groupVote = (n, ctrl) => holdings.filter(h => h.to === n && counted(h, ctrl)).reduce((s, h) => s + num(h.vote), 0);
  const hasFlag = (n, flag, ctrl) => holdings.some(h => h.to === n && h.special === flag && counted(h, ctrl));
  let ctrl = new Set(headId ? [headId] : []);
  for (let i = 0; i < entities.length + 2; i++) {
    let changed = false;
    for (const e of entities) {
      if (e.id === headId || ctrl.has(e.id)) continue;
      if (groupVote(e.id, ctrl) > 50 || hasFlag(e.id, "accord", ctrl)) { ctrl.add(e.id); changed = true; }
    }
    if (!changed) break;
  }
  const interest = {};
  entities.forEach(e => interest[e.id] = e.id === headId ? 100 : 0);
  for (let i = 0; i < entities.length * entities.length + 10; i++) {
    let maxd = 0;
    for (const e of entities) {
      if (e.id === headId) continue;
      const v = holdings.filter(h => h.to === e.id && counted(h, ctrl)).reduce((s, h) => s + num(h.cap) * interest[h.from] / 100, 0);
      maxd = Math.max(maxd, Math.abs(v - interest[e.id]));
      interest[e.id] = v;
    }
    if (maxd < 1e-9) break;
  }
  const reciprocal = headId ? holdings.some(h => h.to === headId) : false;
  const rows = entities.filter(e => e.id !== headId).map(e => {
    const vote = groupVote(e.id, ctrl);
    const controlled = ctrl.has(e.id);
    const agreement = hasFlag(e.id, "accord", ctrl);
    const jointAct = hasFlag(e.id, "conjoint_act", ctrl);
    const joint = hasFlag(e.id, "conjoint", ctrl);
    const infForced = hasFlag(e.id, "influence", ctrl);
    const brokenChain = holdings.some(h => h.to === e.id && h.from !== headId && !ctrl.has(h.from));
    let nature, methode, inPerim = true;
    if (controlled) { nature = (agreement && vote <= 50) ? "Contrôle de fait / par accord" : "Contrôle exclusif"; methode = "Intégration globale"; }
    else if (jointAct) { nature = "Contrôle conjoint (activité conjointe)"; methode = "Intégration partielle"; }
    else if (joint) { nature = "Contrôle conjoint (coentreprise)"; methode = "Mise en équivalence"; }
    else if (vote >= 20 || infForced) { nature = "Influence notable"; methode = "Mise en équivalence"; }
    else { nature = "Hors périmètre"; methode = "—"; inPerim = false; }
    const it = Math.min(100, interest[e.id]);
    const nci = !inPerim ? null : (controlled ? Math.max(0, 100 - it) : Math.max(0, vote - it));
    return { id: e.id, name: e.name || "(sans nom)", vote, controlled, nature, methode, interest: inPerim ? it : null, nci, inPerim, brokenChain };
  });
  return { rows, reciprocal };
}
const PERIM_DEFAULT_ENT = [
  { id: "m", name: "Mère (M)" }, { id: "a", name: "A" }, { id: "b", name: "B" }, { id: "c", name: "C" }, { id: "d", name: "D" },
];
const PERIM_DEFAULT_HOLD = [
  { id: "h1", from: "m", to: "a", cap: "60", vote: "70", special: "" },
  { id: "h2", from: "a", to: "b", cap: "80", vote: "80", special: "" },
  { id: "h3", from: "m", to: "c", cap: "30", vote: "30", special: "conjoint" },
  { id: "h4", from: "a", to: "d", cap: "15", vote: "15", special: "influence" },
];
function PerimetreBuilder() {
  const [entities, setEntities] = useState(PERIM_DEFAULT_ENT);
  const [headId, setHeadId] = useState("m");
  const [holdings, setHoldings] = useState(PERIM_DEFAULT_HOLD);
  const [showRef, setShowRef] = useState(false);
  const [selected, setSelected] = useState(null);
  const [connectMode, setConnectMode] = useState(false);
  const [connectFrom, setConnectFrom] = useState(null);

  const nameOf = (id) => { const e = entities.find(x => x.id === id); return e ? (e.name || "(sans nom)") : "—"; };
  const addEntity = () => { const id = puid(); setEntities(p => [...p, { id, name: "Société " + (p.length + 1) }]); setSelected({ type: "entity", id }); };
  const removeEntity = (id) => { setEntities(p => p.filter(e => e.id !== id)); setHoldings(p => p.filter(h => h.from !== id && h.to !== id)); if (headId === id) setHeadId(""); setSelected(null); };
  const renameEntity = (id, name) => setEntities(p => p.map(e => e.id === id ? { ...e, name } : e));
  const removeHolding = (id) => { setHoldings(p => p.filter(h => h.id !== id)); setSelected(null); };
  const updHolding = (id, k, v) => setHoldings(p => p.map(h => h.id === id ? { ...h, [k]: v } : h));
  const loadExample = () => { setEntities(PERIM_DEFAULT_ENT); setHeadId("m"); setHoldings(PERIM_DEFAULT_HOLD); setSelected(null); setConnectMode(false); setConnectFrom(null); };
  const clickEntity = (id) => {
    if (connectMode) {
      if (!connectFrom) { setConnectFrom(id); }
      else if (connectFrom !== id) { const hid = puid(); setHoldings(p => [...p, { id: hid, from: connectFrom, to: id, cap: "", vote: "", special: "" }]); setConnectMode(false); setConnectFrom(null); setSelected({ type: "holding", id: hid }); }
      return;
    }
    setSelected({ type: "entity", id });
  };
  const clickHolding = (id) => { if (connectMode) return; setSelected({ type: "holding", id }); };

  const { rows, reciprocal } = computePerimetre(entities, headId, holdings);
  const info = {}; rows.forEach(r => info[r.id] = r);

  // ---- auto layout (BFS levels from the mère) ----
  const adj = {}; holdings.forEach(h => { if (h.from && h.to) (adj[h.from] = adj[h.from] || []).push(h.to); });
  const level = {}; if (headId) level[headId] = 0;
  const q = headId ? [headId] : []; let qi = 0;
  while (qi < q.length) { const u = q[qi++]; (adj[u] || []).forEach(v => { if (level[v] === undefined) { level[v] = level[u] + 1; q.push(v); } }); }
  entities.forEach(e => { if (level[e.id] === undefined) level[e.id] = e.id === headId ? 0 : 1; });
  const byLevel = []; entities.forEach(e => { const l = level[e.id]; (byLevel[l] = byLevel[l] || []).push(e.id); });
  const nLev = Math.max(1, byLevel.length);
  const W = 820, ROW = 118, BW = 144, BH = 56, TOP = 30;
  const H = TOP + (nLev - 1) * ROW + BH + 30;
  const pos = {};
  byLevel.forEach((arr, l) => { if (!arr) return; arr.forEach((id, i) => { pos[id] = { cx: W / (arr.length + 1) * (i + 1), cy: TOP + l * ROW + BH / 2 }; }); });

  const SHORT = (m) => m.startsWith("Intégration globale") ? "IG" : m.startsWith("Mise en") ? "MEE" : m.startsWith("Intégration partielle") ? "IP" : "hors";
  const horsOf = (id) => id !== headId && info[id] && !info[id].inPerim;
  const boxFill = (id) => { if (id === headId) return "#4f46e5"; const r = info[id]; if (!r || !r.inPerim) return "#f1f5f9"; const m = r.methode; return m.startsWith("Intégration globale") ? "#334155" : m.startsWith("Mise en") ? "#047857" : m.startsWith("Intégration partielle") ? "#b45309" : "#f1f5f9"; };
  const subOf = (id) => id === headId ? "Consolidante" : (info[id] ? (info[id].inPerim ? `${SHORT(info[id].methode)} · int. ${pctFmt(info[id].interest)}` : "hors périmètre") : "");
  const arrowColor = (sp) => sp === "accord" ? "#6366f1" : (sp === "conjoint" || sp === "conjoint_act") ? "#f59e0b" : sp === "influence" ? "#10b981" : "#94a3b8";
  const edge = (a, b) => { const dx = b.cx - a.cx, dy = b.cy - a.cy; const len = Math.hypot(dx, dy) || 1; const ux = dx / len, uy = dy / len; const off = BH / 2 + 6; return { x1: a.cx + ux * off, y1: a.cy + uy * off, x2: b.cx - ux * (off + 7), y2: b.cy - uy * (off + 7) }; };
  const lw = (s) => Math.max(30, String(s).length * 7 + 10);

  const defsBlock = [
    { c: "#4f46e5", t: "mère" }, { c: "#334155", t: "intégration globale" }, { c: "#047857", t: "mise en équivalence" }, { c: "#b45309", t: "intégration partielle" }, { c: "#cbd5e1", t: "hors périmètre" },
  ];
  const arrLegend = [
    { c: "#94a3b8", t: "détention simple" }, { c: "#6366f1", t: "accord / de fait" }, { c: "#f59e0b", t: "contrôle conjoint" }, { c: "#10b981", t: "influence notable" },
  ];
  const methodColor = (m) => m.startsWith("Intégration globale") ? "text-indigo-700 bg-indigo-50" : m.startsWith("Mise en équiv") ? "text-emerald-700 bg-emerald-50" : m.startsWith("Intégration partielle") ? "text-amber-700 bg-amber-50" : "text-slate-500 bg-slate-100";

  return (
    <div className="space-y-5">
      <Card title="Construis ton périmètre — directement au schéma" icon={<GitBranch size={18} className="text-indigo-600" />} accent="indigo">
        <p className="text-sm text-slate-600">Ajoute des sociétés et relie-les sur le schéma : le tableau du périmètre se calcule automatiquement <strong>selon IFRS</strong>. Les boîtes se colorent par méthode, les flèches portent le % de droits de vote. Clique une boîte ou une flèche pour l'éditer.</p>
        <button onClick={() => setShowRef(s => !s)} className="mt-3 inline-flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-800"><BookOpen size={14} />{showRef ? "Masquer" : "Afficher"} les définitions IFRS &amp; les règles de calcul</button>
        {showRef && (
          <div className="mt-3 space-y-3">
            <Note type="info"><strong>Contrôle (IFRS 10)</strong> — un investisseur contrôle une entité lorsqu'il est exposé ou a droit à des rendements variables du fait de ses liens avec elle et qu'il a la capacité d'influer sur ces rendements par le pouvoir qu'il détient. Trois éléments <strong>réunis (cumulatifs)</strong> : (1) le pouvoir sur les activités pertinentes, (2) l'exposition à des rendements variables, (3) la capacité d'utiliser ce pouvoir pour influer sur ces rendements. → intégration globale.</Note>
            <Note type="info"><strong>Partenariat (IFRS 11)</strong> — accord où deux parties ou plus exercent un <strong>contrôle conjoint</strong> (partage contractuel ; décisions sur les activités pertinentes à l'unanimité). Deux formes : l'<strong>activité conjointe</strong> (droits sur les actifs, obligations sur les passifs → reprise de la quote-part d'actifs/passifs, « intégration partielle ») et la <strong>coentreprise</strong> (droits sur l'actif net → mise en équivalence).</Note>
            <Note type="info"><strong>Influence notable (IAS 28)</strong> — pouvoir de participer aux décisions de politique financière et opérationnelle, sans contrôle ni contrôle conjoint. Présumée dès <strong>20 %</strong> des droits de vote ; peut aussi résulter d'une représentation au conseil, de la participation aux décisions stratégiques ou de liens techniques. → mise en équivalence.</Note>
            <Note type="info"><strong>Entités structurées &amp; droits de vote potentiels</strong> — une entité ad hoc est consolidée si l'investisseur la contrôle au sens d'IFRS 10. Les <strong>droits de vote potentiels</strong> (options, instruments convertibles) exerçables ou convertibles sont pris en compte pour apprécier le contrôle.</Note>
            <div className="rounded-lg border border-slate-200 p-3 bg-slate-50">
              <div className="text-xs font-semibold text-slate-700 mb-1.5">Règles de calcul (IFRS)</div>
              <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                <li><strong>% de contrôle</strong> = votes directs + votes des sociétés sous contrôle exclusif (100 % ou 0 % par maillon). <strong>Rupture de chaîne</strong> dès qu'un maillon n'est plus contrôlé (influence notable ou contrôle conjoint) : on ne continue pas.</li>
                <li><strong>% d'intérêt</strong> = produit des % de capital le long de la chaîne ; en IFRS, calculé uniquement à travers des sociétés contrôlées (un maillon non contrôlé n'est pas traversé).</li>
                <li><strong>Votes doubles</strong> : comptés dans le % de contrôle, jamais dans le % d'intérêt (pas de × 2 sur le capital).</li>
                <li><strong>Actions auto-détenues</strong> : exclues du numérateur ET du dénominateur, pour le contrôle comme pour l'intérêt.</li>
                <li><strong>Certificats d'investissement</strong> (sans droit de vote) : exclus du % de contrôle, au dénominateur du % d'intérêt. <strong>Certificats de droit de vote</strong> : dans le % de contrôle, exclus du % d'intérêt.</li>
              </ul>
            </div>
            <Note type="warn"><strong>Swiss GAAP RPC 30</strong> — définition du contrôle plus directe (majorité des voix ou autre moyen) ; pour une coentreprise, l'<strong>intégration proportionnelle</strong> est admise en plus de la mise en équivalence. Les principes de chaîne restent les mêmes.</Note>
          </div>
        )}
      </Card>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-slate-700 flex items-center gap-2"><Network size={16} className="text-slate-500" /> Schéma du groupe</span>
          <div className="flex-1" />
          <button onClick={addEntity} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-white"><Plus size={14} /> Société</button>
          <button onClick={() => { setConnectMode(m => !m); setConnectFrom(null); }} className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border ${connectMode ? "border-indigo-500 bg-indigo-600 text-white" : "border-slate-300 text-slate-600 hover:bg-white"}`}><GitBranch size={14} /> {connectMode ? "Annuler le lien" : "Relier deux sociétés"}</button>
          <button onClick={loadExample} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-white"><RotateCcw size={13} /> Exemple</button>
        </div>
        {connectMode && <div className="px-4 py-2 bg-indigo-50 text-xs text-indigo-700 border-b border-indigo-100">Clique la société <strong>détentrice</strong>, puis la <strong>détenue</strong>{connectFrom ? ` — détentrice sélectionnée : ${nameOf(connectFrom)}` : ""}.</div>}
        <div className="overflow-x-auto p-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
            <defs><marker id="perimArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" /></marker></defs>
            {holdings.map(h => {
              const a = pos[h.from], b = pos[h.to]; if (!a || !b || h.from === h.to) return null;
              const e = edge(a, b); const col = arrowColor(h.special); const sel = selected && selected.type === "holding" && selected.id === h.id;
              const mx = (e.x1 + e.x2) / 2, my = (e.y1 + e.y2) / 2; const lab = num(h.vote) + "%"; const w = lw(lab);
              return (
                <g key={h.id}>
                  <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={col} strokeWidth={sel ? 3 : 2} markerEnd="url(#perimArrow)" />
                  <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="transparent" strokeWidth="16" onClick={() => clickHolding(h.id)} style={{ cursor: "pointer" }} />
                  <g onClick={() => clickHolding(h.id)} style={{ cursor: "pointer" }}>
                    <rect x={mx - w / 2} y={my - 9} width={w} height="18" rx="4" fill={sel ? "#fef3c7" : "#ffffff"} stroke={sel ? "#f59e0b" : "#cbd5e1"} />
                    <text x={mx} y={my + 3} textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">{lab}</text>
                  </g>
                </g>
              );
            })}
            {entities.map(e => {
              const pp = pos[e.id]; if (!pp) return null;
              const sel = selected && selected.type === "entity" && selected.id === e.id;
              const cf = connectMode && connectFrom === e.id; const hors = horsOf(e.id);
              return (
                <g key={e.id} onClick={() => clickEntity(e.id)} style={{ cursor: "pointer" }}>
                  <rect x={pp.cx - BW / 2} y={pp.cy - BH / 2} width={BW} height={BH} rx="8" fill={boxFill(e.id)} stroke={cf ? "#f59e0b" : sel ? "#fbbf24" : hors ? "#94a3b8" : "none"} strokeWidth={sel || cf ? 3 : hors ? 1.5 : 0} strokeDasharray={hors && !sel && !cf ? "4" : "0"} />
                  <text x={pp.cx} y={pp.cy - 3} textAnchor="middle" fontSize="12" fontWeight="600" fill={hors ? "#475569" : "#ffffff"}>{(e.name || "(sans nom)").slice(0, 20)}</text>
                  <text x={pp.cx} y={pp.cy + 14} textAnchor="middle" fontSize="9" fill={hors ? "#64748b" : "#e2e8f0"}>{subOf(e.id)}</text>
                  {e.id === headId && <text x={pp.cx} y={pp.cy - BH / 2 - 5} textAnchor="middle" fontSize="9" fontWeight="700" fill="#4f46e5">MÈRE</text>}
                </g>
              );
            })}
          </svg>
        </div>
        <div className="px-4 py-2.5 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
          <div className="flex flex-wrap gap-x-3 gap-y-1 items-center"><span className="text-slate-400">Boîtes :</span>{defsBlock.map((d, i) => (<span key={i} className="inline-flex items-center gap-1"><span className="inline-block w-3 h-3 rounded-sm" style={{ background: d.c }} />{d.t}</span>))}</div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 items-center"><span className="text-slate-400">Flèches (% = droits de vote) :</span>{arrLegend.map((d, i) => (<span key={i} className="inline-flex items-center gap-1"><span className="inline-block w-4 h-0.5" style={{ background: d.c }} />{d.t}</span>))}</div>
        </div>
      </div>

      {selected && selected.type === "entity" && (() => {
        const e = entities.find(x => x.id === selected.id); if (!e) return null; const r = info[e.id];
        return (
          <Card title="Société sélectionnée" icon={<Building2 size={18} className="text-slate-600" />}>
            <label className="block text-xs text-slate-500 mb-1">Nom</label>
            <input value={e.name} onChange={ev => renameEntity(e.id, ev.target.value)} placeholder="Nom de la société" className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm mb-3 outline-none focus:border-indigo-500" />
            <div className="flex flex-wrap gap-2">
              {headId !== e.id ? <button onClick={() => setHeadId(e.id)} className="text-xs px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-700 hover:bg-indigo-50">Définir comme mère</button> : <span className="text-xs px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 font-medium">Société mère (consolidante)</span>}
              <button onClick={() => removeEntity(e.id)} className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 inline-flex items-center gap-1"><Trash2 size={13} /> Supprimer</button>
            </div>
            {e.id !== headId && r && <div className="mt-3 text-xs text-slate-500">% contrôle <strong className="text-slate-700">{pctFmt(r.vote)}</strong> · {r.nature} · {r.methode} · % d'intérêt <strong className="text-slate-700">{r.interest === null ? "—" : pctFmt(r.interest)}</strong></div>}
          </Card>
        );
      })()}

      {selected && selected.type === "holding" && (() => {
        const h = holdings.find(x => x.id === selected.id); if (!h) return null;
        return (
          <Card title="Lien de détention sélectionné" icon={<Network size={18} className="text-slate-600" />}>
            <div className="flex flex-wrap items-end gap-2">
              <div className="flex flex-col"><span className="text-xs text-slate-400 mb-0.5">Détentrice</span>
                <select value={h.from} onChange={e => updHolding(h.id, "from", e.target.value)} className="w-36 rounded-md border border-slate-300 px-2 py-1 text-sm bg-white"><option value="">—</option>{entities.map(e => <option key={e.id} value={e.id}>{e.name || "(sans nom)"}</option>)}</select></div>
              <span className="text-xs text-slate-400 pb-1.5">détient</span>
              <div className="flex flex-col"><span className="text-xs text-slate-400 mb-0.5">Détenue</span>
                <select value={h.to} onChange={e => updHolding(h.id, "to", e.target.value)} className="w-36 rounded-md border border-slate-300 px-2 py-1 text-sm bg-white"><option value="">—</option>{entities.map(e => <option key={e.id} value={e.id}>{e.name || "(sans nom)"}</option>)}</select></div>
              <div className="flex flex-col"><span className="text-xs text-slate-400 mb-0.5">% capital</span><input type="number" value={h.cap} onChange={e => updHolding(h.id, "cap", e.target.value)} className="w-20 rounded-md border border-slate-300 px-2 py-1 text-sm text-right tabular-nums" /></div>
              <div className="flex flex-col"><span className="text-xs text-slate-400 mb-0.5">% droits de vote</span><input type="number" value={h.vote} onChange={e => updHolding(h.id, "vote", e.target.value)} className="w-20 rounded-md border border-slate-300 px-2 py-1 text-sm text-right tabular-nums" /></div>
              <div className="flex flex-col"><span className="text-xs text-slate-400 mb-0.5">Spécificité</span><select value={h.special} onChange={e => updHolding(h.id, "special", e.target.value)} className="w-56 rounded-md border border-slate-300 px-2 py-1 text-sm bg-white">{PERIM_SPECIALS.map(s => <option key={s.v} value={s.v}>{s.l}</option>)}</select></div>
              <button onClick={() => removeHolding(h.id)} className="text-slate-300 hover:text-red-500 pb-1.5"><Trash2 size={16} /></button>
            </div>
            <Note type="info"><strong>% capital</strong> → % d'intérêt, <strong>% droits de vote</strong> → % de contrôle. Vote double : votes &gt; capital ; certificat sans droit de vote : l'inverse ; actions auto-détenues : saisis les % nets.</Note>
          </Card>
        );
      })()}

      {!selected && <Note type="info">Clique une <strong>société</strong> ou une <strong>flèche</strong> du schéma pour la modifier. « + Société » ajoute une boîte ; « Relier deux sociétés » crée un lien en cliquant la détentrice puis la détenue.</Note>}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="bg-slate-800 text-white px-4 py-2.5 text-sm font-semibold flex items-center gap-2"><Table size={16} /> Tableau du périmètre de consolidation — IFRS</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-max">
            <thead><tr className="bg-slate-100 text-slate-600 text-xs">
              <th className="px-3 py-2 text-left font-medium">Société</th>
              <th className="px-3 py-2 text-right font-medium">% de contrôle</th>
              <th className="px-3 py-2 text-left font-medium">Nature du contrôle</th>
              <th className="px-3 py-2 text-left font-medium">Méthode</th>
              <th className="px-3 py-2 text-right font-medium">% d'intérêt</th>
              <th className="px-3 py-2 text-right font-medium">% NCI</th>
            </tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={6} className="px-3 py-4 text-center text-slate-400 text-sm">Ajoute des sociétés et des liens pour voir le périmètre.</td></tr>}
              {rows.map(r => (
                <tr key={r.id} className={`border-t border-slate-100 ${r.inPerim ? "" : "text-slate-400"}`}>
                  <td className="px-3 py-2 font-medium text-slate-700">{r.name}{r.brokenChain && !r.controlled && <span className="block text-xs font-normal text-amber-600">⚠ droits via une société non contrôlée exclus (chaîne rompue)</span>}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{pctFmt(r.vote)}</td>
                  <td className="px-3 py-2">{r.nature}</td>
                  <td className="px-3 py-2"><span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${methodColor(r.methode)}`}>{r.methode}</span></td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.interest === null ? "—" : pctFmt(r.interest)}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.nci === null ? "—" : pctFmt(r.nci)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 text-xs text-slate-500 border-t border-slate-100 space-y-1">
          <p><strong>% de contrôle</strong> = votes directs + votes des sociétés contrôlées (100 % par maillon contrôlé, 0 sinon). <strong>% d'intérêt</strong> = produit des % de capital, uniquement à travers des sociétés contrôlées (règle IFRS).</p>
          <p><strong>% NCI</strong> = 100 % − % d'intérêt (intégration globale) ; = % de contrôle − % d'intérêt (mise en équivalence).</p>
        </div>
      </div>
      {reciprocal && <Note type="warn">Une société détient des titres de la mère (<strong>liaison réciproque / auto-contrôle</strong>). Le % d'intérêt « externe » se calcule alors par la technique de la <strong>mère fictive</strong> (non automatisée ici) : 100 % − part auto-détenue = X, puis on rapporte les participations à X.</Note>}
    </div>
  );
}

/* ===================== COURS COMPLET (Swiss GAAP RPC) ===================== */
const COURS_CHAPITRES = [
  { id: "groupe", label: "1 · Notion de groupe" },
  { id: "processus", label: "2 · Le processus" },
  { id: "capital", label: "3 · Consolidation du capital" },
  { id: "fp", label: "4 · Fonds propres" },
  { id: "recip", label: "5 · Opérations réciproques" },
  { id: "benef", label: "6 · Bénéfices internes" },
  { id: "subseq", label: "7 · Années suivantes" },
  { id: "apur", label: "8 · Apurement (BC1→BC2)" },
  { id: "mino", label: "9 · Intérêts minoritaires" },
  { id: "prop", label: "10 · Intégration proportionnelle" },
  { id: "mee", label: "11 · Mise en équivalence" },
  { id: "synth", label: "12 · Méthodes & états" },
  { id: "theorie", label: "13 · Théorie avancée" },
  { id: "exo", label: "14 · Entraînement" },
];

function CoursPourquoi({ lines }) {
  return (
    <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3 mt-2">
      <div className="text-xs font-semibold text-indigo-700 mb-2 flex items-center gap-1.5"><Info size={14} /> Pourquoi ce débit / ce crédit ?</div>
      <ul className="space-y-1.5">
        {lines.map((l, i) => (
          <li key={i} className="text-xs text-slate-700 flex gap-2 items-start">
            <span className={`shrink-0 w-14 text-center rounded text-white text-xs font-semibold py-0.5 ${l.sens === "D" ? "bg-indigo-600" : "bg-emerald-600"}`}>{l.sens === "D" ? "Débit" : "Crédit"}</span>
            <span><strong>{l.compte}</strong> — {l.why}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NumIn({ label, value, set, suffix }) {
  return (
    <label className="flex flex-col">
      <span className="text-xs text-slate-500 mb-0.5">{label}</span>
      <div className="flex items-center gap-1">
        <input type="number" value={value} onChange={e => set(e.target.value)} className="w-24 rounded-md border border-slate-300 px-2 py-1 text-sm text-right tabular-nums outline-none focus:border-indigo-500" />
        {suffix && <span className="text-xs text-slate-400">{suffix}</span>}
      </div>
    </label>
  );
}

function CapitalConsoWidget() {
  const [prix, setPrix] = useState("150");
  const [capital, setCapital] = useState("100");
  const [reserves, setReserves] = useState("30");
  const [tr, setTr] = useState("benchmark");
  const fp = num(capital) + num(reserves);
  const diff = num(prix) - fp;
  const gw = diff > 0 ? diff : 0;
  const bw = diff < 0 ? -diff : 0;
  const cas = diff > 0 ? "goodwill" : diff < 0 ? "badwill" : "aucune";
  const casColor = cas === "goodwill" ? "bg-indigo-600" : cas === "badwill" ? "bg-amber-500" : "bg-emerald-600";
  const casLabel = cas === "goodwill" ? "Goodwill (prix > fonds propres)" : cas === "badwill" ? "Goodwill négatif / badwill (prix < fonds propres)" : "Aucune différence (prix = fonds propres)";

  let lines, why;
  if (cas === "aucune") {
    lines = [{ compte: "Fonds propres de F (capital + réserves)", debit: fp }, { compte: "Participation à F", credit: fp }];
    why = [
      { sens: "D", compte: "Fonds propres de F", why: "on annule les capitaux propres de la filiale : ses actifs et passifs sont déjà repris ligne à ligne, les FP feraient double emploi." },
      { sens: "C", compte: "Participation à F", why: "on supprime le titre de participation chez la mère, qui représentait justement cette filiale (élimination du double comptage)." },
    ];
  } else if (cas === "goodwill") {
    lines = [{ compte: "Fonds propres de F (capital + réserves)", debit: fp }, { compte: "Goodwill", debit: gw }, { compte: "Participation à F", credit: num(prix) }];
    why = [
      { sens: "D", compte: "Fonds propres de F", why: "on annule les capitaux propres repris de la filiale (déjà représentés par ses actifs/passifs)." },
      { sens: "D", compte: "Goodwill", why: `c'est un actif (immobilisation incorporelle) : le surplus payé ${fmt(gw)} au-delà des fonds propres = synergies, savoir-faire, position de marché.` },
      { sens: "C", compte: "Participation à F", why: `on solde le titre pour son coût total ${fmt(num(prix))} ; FP ${fmt(fp)} + goodwill ${fmt(gw)} = prix payé.` },
    ];
  } else {
    if (tr === "ifrs") {
      lines = [{ compte: "Fonds propres de F (capital + réserves)", debit: fp }, { compte: "Participation à F", credit: num(prix) }, { compte: "Bénéfice (gain d'acquisition)", credit: bw }];
      why = [
        { sens: "D", compte: "Fonds propres de F", why: "on annule les capitaux propres repris." },
        { sens: "C", compte: "Participation à F", why: `on solde le titre pour son coût ${fmt(num(prix))}.` },
        { sens: "C", compte: "Bénéfice (gain)", why: `IFRS : la bonne affaire (${fmt(bw)}) est un produit immédiat (bargain purchase).` },
      ];
    } else {
      lines = [{ compte: "Fonds propres de F (capital + réserves)", debit: fp }, { compte: "Participation à F", credit: num(prix) }, { compte: "Goodwill négatif (passif)", credit: bw }];
      why = [
        { sens: "D", compte: "Fonds propres de F", why: "on annule les capitaux propres repris." },
        { sens: "C", compte: "Participation à F", why: `on solde le titre pour son coût ${fmt(num(prix))}.` },
        { sens: "C", compte: "Goodwill négatif", why: `Swiss GAAP : l'excédent de FP sur le prix (${fmt(bw)}) devient un poste au passif (réserve de badwill).` },
      ];
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-4 items-end p-3 rounded-lg bg-slate-50 border border-slate-200">
        <NumIn label="Prix d'achat payé par M" value={prix} set={setPrix} />
        <NumIn label="Capital-actions de F" value={capital} set={setCapital} />
        <NumIn label="Réserves de F (à l'acquisition)" value={reserves} set={setReserves} />
      </div>
      <div className={`rounded-lg px-4 py-2.5 text-white text-sm font-semibold flex flex-wrap items-center gap-x-3 ${casColor}`}>
        <span>{casLabel}</span>
        <span className="text-white/80 font-normal">Prix {fmt(num(prix))} − fonds propres {fmt(fp)} = {fmt(diff)}</span>
      </div>
      <Journal n="C" title="Écriture de consolidation du capital" lines={lines} />
      <CoursPourquoi lines={why} />

      {cas !== "aucune" && (
        <div>
          <div className="flex flex-wrap gap-2 mt-3 mb-2">
            {[["benchmark", "Swiss GAAP — Benchmark"], ["alternative", "Swiss GAAP — Alternative"], ["ifrs", "IFRS"]].map(([v, l]) => (
              <button key={v} onClick={() => setTr(v)} className={`text-xs px-3 py-1.5 rounded-lg border ${tr === v ? "border-indigo-500 bg-indigo-600 text-white" : "border-slate-300 text-slate-600 hover:bg-slate-50"}`}>{l}</button>
            ))}
          </div>
          {cas === "goodwill" && tr === "benchmark" && (<>
            <Journal n="A" title="Puis chaque année : amortissement du goodwill (sur 5 ans)" lines={[{ compte: "Amortissement du goodwill (charge)", debit: gw / 5 }, { compte: "Goodwill", credit: gw / 5 }]} note={`Dotation annuelle = ${fmt(gw)} ÷ 5 ans = ${fmt(gw / 5)}. Le goodwill est activé puis amorti linéairement (usuel 5 ans, max 20), avec test de dépréciation en complément.`} />
            <Note type="info">Variante principale suisse : le résultat supporte une charge récurrente, donc une rentabilité affichée plus prudente.</Note>
          </>)}
          {cas === "goodwill" && tr === "alternative" && (<>
            <Journal n="A" title="Variante : goodwill compensé avec les fonds propres" lines={[{ compte: "Réserves issues du bénéfice (fonds propres)", debit: gw }, { compte: "Goodwill", credit: gw }]} note="Le goodwill ne figure jamais à l'actif : il est imputé directement sur les fonds propres dès l'acquisition. L'annexe doit indiquer l'effet théorique d'une activation + amortissement." />
            <Note type="info">Pas de charge d'amortissement ultérieure, mais des fonds propres plus faibles dès le départ.</Note>
          </>)}
          {cas === "goodwill" && tr === "ifrs" && (
            <Note type="tip"><strong>IFRS</strong> : le goodwill est activé mais <strong>jamais amorti</strong>. On teste sa valeur chaque année (test de dépréciation, IAS 36) ; en cas d'échec, une perte — irréversible — est constatée. Pas de charge récurrente, mais risque de dépréciation brutale.</Note>
          )}
          {cas === "badwill" && tr === "benchmark" && (<>
            <Journal n="D" title="Puis : dissolution du goodwill négatif (sur 5 ans max)" lines={[{ compte: "Goodwill négatif (passif)", debit: bw / 5 }, { compte: "Produit (dissolution du badwill)", credit: bw / 5 }]} note={`Reprise annuelle = ${fmt(bw)} ÷ 5 = ${fmt(bw / 5)}. Le badwill, inscrit au passif, est dissous sur 5 ans au plus, en améliorant le résultat.`} />
          </>)}
          {cas === "badwill" && tr === "alternative" && (
            <Note type="info"><strong>Alternative suisse</strong> : le badwill est compensé directement avec les capitaux propres (pas de poste au passif). L'annexe indique les conséquences de ce choix.</Note>
          )}
          {cas === "badwill" && tr === "ifrs" && (
            <Note type="tip"><strong>IFRS</strong> : après revérification des justes valeurs, le badwill est comptabilisé <strong>immédiatement en produit</strong> (déjà inclus dans l'écriture ci-dessus).</Note>
          )}
        </div>
      )}
    </div>
  );
}

function ICProfitWidget() {
  const [marge, setMarge] = useState("20");
  const [stock, setStock] = useState("100");
  const m = Math.round(num(stock) * num(marge)) / 100;
  const cout = num(stock) - m;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-4 items-end p-3 rounded-lg bg-slate-50 border border-slate-200">
        <NumIn label="Stock final (au prix interne)" value={stock} set={setStock} />
        <NumIn label="Marge brute du vendeur" value={marge} set={setMarge} suffix="%" />
      </div>
      <div className="rounded-lg px-4 py-2.5 bg-indigo-600 text-white text-sm flex flex-wrap gap-x-3 items-center">
        <span className="font-semibold">Marge interne non réalisée = {fmt(m)}</span>
        <span className="text-white/80">stock {fmt(num(stock))} × {num(marge)} % ; ramené au coût groupe {fmt(cout)}</span>
      </div>
      <Journal n="1" title="Élimination du bénéfice interne dans le stock" lines={[{ compte: "Bénéfice (réserves / résultat)", debit: m }, { compte: "Stock de marchandises", credit: m }]} />
      <CoursPourquoi lines={[
        { sens: "D", compte: "Bénéfice", why: `le profit ${fmt(m)} n'est pas réalisé tant que le bien n'a pas quitté le groupe : on l'enlève du résultat consolidé.` },
        { sens: "C", compte: "Stock de marchandises", why: `on ramène le stock à son coût pour le groupe (${fmt(cout)}) : il était surévalué de la marge interne.` },
      ]} />
      <Note type="info">En parallèle, le chiffre d'affaires interne (vente) est neutralisé contre les achats internes : <strong>Débit Ventes / Crédit Charges de marchandises</strong>. Cela n'a pas d'effet sur le résultat (mêmes montants), contrairement à l'élimination de la marge ci-dessus.</Note>
    </div>
  );
}

function MinoWidget() {
  const [pct, setPct] = useState("75");
  const [capital, setCapital] = useState("100");
  const [reserves, setReserves] = useState("80");
  const [benefice, setBenefice] = useState("20");
  const [prix, setPrix] = useState("145");
  const p = num(pct), mino = Math.max(0, 100 - p);
  const fpAcq = num(capital) + num(reserves);
  const capM = num(capital) * p / 100, resM = num(reserves) * p / 100;
  const capN = num(capital) * mino / 100, resN = num(reserves) * mino / 100;
  const gw = Math.round((num(prix) - fpAcq * p / 100) * 100) / 100;
  const pmf = Math.round((capN + resN) * 100) / 100;
  const pmb = Math.round(num(benefice) * mino / 100 * 100) / 100;
  const capLines = gw >= 0
    ? [{ compte: `Capital-actions (${p} %)`, debit: capM }, { compte: `Réserves issues du capital (${p} %)`, debit: resM }, { compte: "Goodwill", debit: gw }, { compte: "Participation à F", credit: num(prix) }]
    : [{ compte: `Capital-actions (${p} %)`, debit: capM }, { compte: `Réserves issues du capital (${p} %)`, debit: resM }, { compte: "Participation à F", credit: num(prix) }, { compte: "Goodwill négatif", credit: -gw }];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-4 items-end p-3 rounded-lg bg-slate-50 border border-slate-200">
        <NumIn label="% détenu par la mère" value={pct} set={setPct} suffix="%" />
        <NumIn label="Capital-actions de F" value={capital} set={setCapital} />
        <NumIn label="Réserves de F (acquisition)" value={reserves} set={setReserves} />
        <NumIn label="Bénéfice de F (année)" value={benefice} set={setBenefice} />
        <NumIn label="Prix payé par M" value={prix} set={setPrix} />
      </div>
      <div className="rounded-lg px-4 py-2.5 bg-indigo-600 text-white text-sm flex flex-wrap gap-x-3 items-center">
        <span className="font-semibold">Minoritaires : {fmt(mino)} %</span>
        <span className="text-white/80">{gw >= 0 ? `Goodwill ${fmt(gw)}` : `Goodwill négatif ${fmt(-gw)}`} = prix {fmt(num(prix))} − {fmt(p)} % × FP {fmt(fpAcq)}</span>
      </div>
      <Journal n="1" title={`Consolidation du capital (part mère ${p} %)`} lines={capLines} />
      <Journal n="2" title={`Parts des minoritaires aux fonds propres (${fmt(mino)} %)`} lines={[{ compte: `Capital-actions (${fmt(mino)} %)`, debit: capN }, { compte: `Réserves issues du capital (${fmt(mino)} %)`, debit: resN }, { compte: "PMF (parts minoritaires aux FP)", credit: pmf }]} />
      <Journal n="3" title={`Parts des minoritaires au résultat (${fmt(mino)} %)`} lines={[{ compte: "Bénéfice Bilan", debit: pmb }, { compte: "PMB Bilan", credit: pmb }]} note={`${fmt(mino)} % du bénéfice de F (${fmt(num(benefice))}) = ${fmt(pmb)} reviennent aux minoritaires. Côté résultat : Débit PMB CR / Crédit Bénéfice CR.`} />
      <CoursPourquoi lines={[
        { sens: "D", compte: "Capital + Réserves (part mère)", why: `on ne compense que la quote-part de la mère (${p} %) des fonds propres de la filiale contre le prix payé.` },
        { sens: "C", compte: "PMF", why: `la quote-part des minoritaires (${fmt(mino)} %) des fonds propres devient un poste distinct dans les fonds propres du groupe.` },
        { sens: "C", compte: "PMB", why: "la part des minoritaires dans le bénéfice est retirée du résultat attribuable à la holding." },
      ]} />
    </div>
  );
}

function MEEWidget() {
  const [pct, setPct] = useState("25");
  const [valInit, setValInit] = useState("125");
  const [resultat, setResultat] = useState("36");
  const [divDistrib, setDivDistrib] = useState("4");
  const [amortGW, setAmortGW] = useState("5");
  const p = num(pct);
  const qp = Math.round(num(resultat) * p / 100 * 100) / 100;
  const divRecu = Math.round(num(divDistrib) * p / 100 * 100) / 100;
  const amg = num(amortGW);
  const valFin = Math.round((num(valInit) + qp - divRecu - amg) * 100) / 100;
  const evo = [
    { label: "Valeur initiale (coût ou valeur précédente)", v: num(valInit) },
    { label: `+ Quote-part de résultat (${p} % × ${fmt(num(resultat))})`, v: qp },
    { label: `− Dividende reçu (${p} % × ${fmt(num(divDistrib))})`, v: -divRecu },
    { label: "− Amortissement du goodwill inclus", v: -amg },
  ];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-4 items-end p-3 rounded-lg bg-slate-50 border border-slate-200">
        <NumIn label="% détenu" value={pct} set={setPct} suffix="%" />
        <NumIn label="Valeur initiale" value={valInit} set={setValInit} />
        <NumIn label="Résultat de l'associée" value={resultat} set={setResultat} />
        <NumIn label="Dividende distribué" value={divDistrib} set={setDivDistrib} />
        <NumIn label="Amort. du goodwill" value={amortGW} set={setAmortGW} />
      </div>
      <div className="rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <tbody>
            {evo.map((r, i) => (<tr key={i} className="border-b border-slate-50"><td className="px-3 py-1.5 text-slate-600">{r.label}</td><td className="px-3 py-1.5 text-right tabular-nums">{fmt(r.v)}</td></tr>))}
            <tr className="font-semibold text-slate-800 bg-emerald-50"><td className="px-3 py-1.5">= Valeur de mise en équivalence</td><td className="px-3 py-1.5 text-right tabular-nums">{fmt(valFin)}</td></tr>
          </tbody>
        </table>
      </div>
      <Journal n="MEE" title="Écriture d'ajustement (effet net sur la participation)" lines={[
        { compte: "Participation Société associée", debit: qp },
        { compte: "Bénéfice (quote-part de résultat)", credit: qp },
        { compte: "Bénéfice (extourne du dividende reçu)", debit: divRecu },
        { compte: "Participation Société associée", credit: divRecu },
        { compte: "Bénéfice (amortissement du goodwill)", debit: amg },
        { compte: "Participation Société associée", credit: amg },
      ]} note={`Effet net sur la participation : +${fmt(qp)} − ${fmt(divRecu)} − ${fmt(amg)} = ${fmt(qp - divRecu - amg)}.`} />
      <CoursPourquoi lines={[
        { sens: "D", compte: "Participation Société associée", why: "la quote-part de résultat de l'associée augmente la valeur des titres mis en équivalence." },
        { sens: "C", compte: "Participation (dividende)", why: "le dividende reçu n'est pas un produit : il réduit la valeur des titres (on récupère une part de la quote-part déjà comptabilisée)." },
        { sens: "C", compte: "Participation (amort. goodwill)", why: "le goodwill inclus dans les titres est amorti en diminuant la valeur d'équivalence." },
      ]} />
    </div>
  );
}

function LiasseWidget() {
  const [on, setOn] = useState({ e1: false, e2: false, e3: false });
  const toggle = k => setOn(p => ({ ...p, [k]: !p[k] }));
  const ROWS = [
    { id: "act", nom: "Actifs divers", nat: "actif", m: 640, f: 250 },
    { id: "stock", nom: "Stock de marchandises", nat: "actif", m: 0, f: 60 },
    { id: "ccf", nom: "Compte courant avec F", nat: "actif", m: 40, f: 0 },
    { id: "part", nom: "Participation à F", nat: "actif", m: 170, f: 0 },
    { id: "gw", nom: "Goodwill", nat: "actif", m: 0, f: 0 },
    { id: "fe", nom: "Fonds étrangers", nat: "passif", m: 300, f: 100 },
    { id: "ccm", nom: "Compte courant avec M", nat: "passif", m: 0, f: 40 },
    { id: "cap", nom: "Capital-actions", nat: "passif", m: 400, f: 100 },
    { id: "res", nom: "Réserves", nat: "passif", m: 130, f: 50 },
    { id: "ben", nom: "Bénéfice", nat: "passif", m: 20, f: 20 },
  ];
  const ECR = {
    e1: { cap: { d: 100 }, res: { d: 50 }, gw: { d: 20 }, part: { c: 170 } },
    e2: { ccm: { d: 40 }, ccf: { c: 40 } },
    e3: { ben: { d: 10 }, stock: { c: 10 } },
  };
  const dc = (rowId) => { let d = 0, c = 0; Object.keys(ECR).forEach(k => { if (on[k] && ECR[k][rowId]) { d += ECR[k][rowId].d || 0; c += ECR[k][rowId].c || 0; } }); return { d, c }; };
  const grp = (r) => { const { d, c } = dc(r.id); return r.nat === "actif" ? r.m + r.f + d - c : r.m + r.f + c - d; };
  const totActif = ROWS.filter(r => r.nat === "actif").reduce((s, r) => s + grp(r), 0);
  const totPassif = ROWS.filter(r => r.nat === "passif").reduce((s, r) => s + grp(r), 0);
  const cumA = ROWS.filter(r => r.nat === "actif").reduce((s, r) => s + r.m + r.f, 0);
  const cumP = ROWS.filter(r => r.nat === "passif").reduce((s, r) => s + r.m + r.f, 0);
  const eq = Math.abs(totActif - totPassif) < 0.001;
  const ecrItems = [["e1", "① Consolidation du capital"], ["e2", "② Comptes courants réciproques"], ["e3", "③ Marge interne dans le stock"]];
  const Row = ({ r }) => {
    const { d, c } = dc(r.id);
    return (
      <tr className="border-b border-slate-50">
        <td className={`px-2 py-1 ${r.nat === "passif" ? "text-slate-500" : "text-slate-700"}`}>{r.nom}</td>
        <td className="px-2 py-1 text-right tabular-nums text-slate-400">{r.m ? fmt(r.m) : ""}</td>
        <td className="px-2 py-1 text-right tabular-nums text-slate-400">{r.f ? fmt(r.f) : ""}</td>
        <td className="px-2 py-1 text-right tabular-nums">{fmt(r.m + r.f)}</td>
        <td className="px-2 py-1 text-right tabular-nums text-indigo-600">{d ? fmt(d) : ""}</td>
        <td className="px-2 py-1 text-right tabular-nums text-emerald-600">{c ? fmt(c) : ""}</td>
        <td className="px-2 py-1 text-right tabular-nums font-semibold text-slate-800">{fmt(grp(r))}</td>
      </tr>
    );
  };
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {ecrItems.map(([k, l]) => (<button key={k} onClick={() => toggle(k)} className={`text-xs px-3 py-1.5 rounded-lg border ${on[k] ? "border-indigo-500 bg-indigo-600 text-white" : "border-slate-300 text-slate-600 hover:bg-slate-50"}`}>{on[k] ? "✓ " : ""}{l}</button>))}
      </div>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-xs min-w-max">
          <thead><tr className="bg-slate-100 text-slate-500">
            <th className="px-2 py-1.5 text-left font-medium">Poste</th>
            <th className="px-2 py-1.5 text-right font-medium">Comptes M</th>
            <th className="px-2 py-1.5 text-right font-medium">Comptes F</th>
            <th className="px-2 py-1.5 text-right font-medium">Bilan cumulé</th>
            <th className="px-2 py-1.5 text-right font-medium text-indigo-600">Écr. Débit</th>
            <th className="px-2 py-1.5 text-right font-medium text-emerald-600">Écr. Crédit</th>
            <th className="px-2 py-1.5 text-right font-medium">Groupe</th>
          </tr></thead>
          <tbody>
            {ROWS.filter(r => r.nat === "actif").map(r => <Row key={r.id} r={r} />)}
            <tr className="bg-slate-50 font-semibold text-slate-700"><td className="px-2 py-1">Total actif</td><td /><td /><td className="px-2 py-1 text-right tabular-nums">{fmt(cumA)}</td><td /><td /><td className="px-2 py-1 text-right tabular-nums">{fmt(totActif)}</td></tr>
            {ROWS.filter(r => r.nat === "passif").map(r => <Row key={r.id} r={r} />)}
            <tr className="bg-slate-50 font-semibold text-slate-700"><td className="px-2 py-1">Total passif</td><td /><td /><td className="px-2 py-1 text-right tabular-nums">{fmt(cumP)}</td><td /><td /><td className="px-2 py-1 text-right tabular-nums">{fmt(totPassif)}</td></tr>
          </tbody>
        </table>
      </div>
      <div className={`rounded-lg px-4 py-2 text-sm font-medium ${eq ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"}`}>
        {eq ? `Bilan équilibré : actif = passif = ${fmt(totActif)}` : `Écart actif / passif : ${fmt(totActif - totPassif)} — il reste des écritures à activer.`}
      </div>
      <Note type="tip">Active les écritures une à une : la colonne <strong>Groupe</strong> se construit sous tes yeux. Sans aucune écriture, le cumulé compte deux fois la participation et les opérations internes ({fmt(cumA)}). Avec les trois, la participation et le compte courant disparaissent, le goodwill apparaît, la marge interne sort du bénéfice — et le bilan du groupe est équilibré.</Note>
    </div>
  );
}

const EXO_QUESTIONS = [
  { situation: "M détient 100 % de F. Le prix payé égale les fonds propres de F. On élimine la participation contre les fonds propres de la filiale.", options: ["Participation à F", "Fonds propres de F", "Goodwill", "Bénéfice", "Fonds étrangers"], debit: "Fonds propres de F", credit: "Participation à F", why: "On annule les fonds propres repris de la filiale (débit) contre le titre de participation chez la mère (crédit) : ils représentaient la même chose." },
  { situation: "Le prix payé dépasse les fonds propres de F : on inscrit le surplus à l'actif.", options: ["Goodwill", "Participation à F", "Réserves", "Fonds propres de F", "Bénéfice"], debit: "Goodwill", credit: "Participation à F", why: "Le surplus payé est un actif incorporel (goodwill, au débit), soldé contre le reste de la participation (crédit)." },
  { situation: "Deux sociétés du groupe ont un compte courant réciproque (l'une doit à l'autre). On le compense.", options: ["Compte courant (dette interne)", "Compte courant (créance interne)", "Fonds étrangers", "Banque", "Produits financiers"], debit: "Compte courant (dette interne)", credit: "Compte courant (créance interne)", why: "On annule la dette interne (débit, c'est un passif) contre la créance interne (crédit, c'est un actif) : à l'intérieur du groupe elles s'annulent." },
  { situation: "Une société du groupe a vendu des marchandises à une autre. On neutralise ce chiffre d'affaires interne (le bien a été revendu à des tiers).", options: ["Ventes de marchandises", "Charges de marchandises", "Stock de marchandises", "Bénéfice", "Produits financiers"], debit: "Ventes de marchandises", credit: "Charges de marchandises", why: "On supprime le produit de vente interne (débit) et l'achat correspondant (crédit) ; l'effet sur le résultat est nul." },
  { situation: "Le stock final contient encore une marge interne non réalisée vis-à-vis de l'extérieur. On l'élimine.", options: ["Bénéfice (réserves / résultat)", "Stock de marchandises", "Ventes de marchandises", "Charges de marchandises", "Goodwill"], debit: "Bénéfice (réserves / résultat)", credit: "Stock de marchandises", why: "Le profit non réalisé sort du résultat (débit) et le stock est ramené au coût du groupe (crédit)." },
  { situation: "Une filiale a versé un dividende à la mère, prélevé sur un bénéfice d'un exercice antérieur.", options: ["Produits des participations", "Réserves issues du bénéfice", "Banque", "Bénéfice", "Capital-actions"], debit: "Produits des participations", credit: "Réserves issues du bénéfice", why: "Pour le groupe, c'est une distribution à soi-même : on annule le produit de participation (débit) et on rétablit les réserves de la filiale (crédit)." },
  { situation: "Swiss GAAP, variante Benchmark : on passe l'amortissement annuel du goodwill activé.", options: ["Amortissement du goodwill (charge)", "Goodwill", "Réserves", "Bénéfice", "Participation à F"], debit: "Amortissement du goodwill (charge)", credit: "Goodwill", why: "La charge d'amortissement (débit) réduit la valeur du goodwill inscrit à l'actif (crédit)." },
  { situation: "Mise en équivalence : on enregistre la quote-part de résultat de l'entreprise associée.", options: ["Participation Société associée", "Produits Société associée", "Banque", "Goodwill", "Réserves issues du capital"], debit: "Participation Société associée", credit: "Produits Société associée", why: "La quote-part de résultat augmente la valeur des titres mis en équivalence (débit) en contrepartie d'un produit (crédit)." },
];

function EcritureExercice() {
  const [i, setI] = useState(0);
  const [d, setD] = useState("");
  const [c, setC] = useState("");
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = EXO_QUESTIONS[i];
  const ok = d === q.debit && c === q.credit;
  const verifier = () => { if (checked) return; setChecked(true); if (ok) setScore(s => s + 1); };
  const suivant = () => { if (i + 1 >= EXO_QUESTIONS.length) { setDone(true); return; } setI(i + 1); setD(""); setC(""); setChecked(false); };
  const restart = () => { setI(0); setD(""); setC(""); setChecked(false); setScore(0); setDone(false); };
  if (done) return (
    <div className="text-center py-6">
      <div className="text-3xl font-bold text-indigo-700">{score} / {EXO_QUESTIONS.length}</div>
      <p className="text-sm text-slate-500 mt-1">{score === EXO_QUESTIONS.length ? "Parfait — tu maîtrises les écritures !" : score >= EXO_QUESTIONS.length * 0.6 ? "Bien joué ! Revois les écritures manquées." : "Reprends les chapitres concernés, puis réessaie."}</p>
      <button onClick={restart} className="mt-3 inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg border border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-700"><RotateCcw size={15} /> Recommencer</button>
    </div>
  );
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-400"><span>Question {i + 1} / {EXO_QUESTIONS.length}</span><span>Score : {score}</span></div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">{q.situation}</div>
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="flex flex-col"><span className="text-xs text-indigo-700 font-semibold mb-1">Compte à débiter</span>
          <select value={d} onChange={e => setD(e.target.value)} disabled={checked} className="rounded-md border border-slate-300 px-2 py-1.5 text-sm bg-white"><option value="">— choisir —</option>{q.options.map(o => <option key={o} value={o}>{o}</option>)}</select></label>
        <label className="flex flex-col"><span className="text-xs text-emerald-700 font-semibold mb-1">Compte à créditer</span>
          <select value={c} onChange={e => setC(e.target.value)} disabled={checked} className="rounded-md border border-slate-300 px-2 py-1.5 text-sm bg-white"><option value="">— choisir —</option>{q.options.map(o => <option key={o} value={o}>{o}</option>)}</select></label>
      </div>
      {!checked && <button onClick={verifier} disabled={!d || !c} className={`text-sm px-4 py-2 rounded-lg border ${(!d || !c) ? "border-slate-200 text-slate-300 cursor-not-allowed" : "border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-700"}`}>Vérifier</button>}
      {checked && (
        <div className={`rounded-lg p-3 text-sm border ${ok ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-amber-50 border-amber-200 text-amber-800"}`}>
          <div className="font-semibold flex items-center gap-1.5">{ok ? <><CheckCircle2 size={16} /> Correct !</> : <><AlertTriangle size={16} /> Pas tout à fait.</>}</div>
          {!ok && <p className="mt-1">Réponse : <strong>Débit</strong> {q.debit} / <strong>Crédit</strong> {q.credit}.</p>}
          <p className="mt-1 text-slate-600">{q.why}</p>
          <button onClick={suivant} className="mt-2 inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg border border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-700">{i + 1 >= EXO_QUESTIONS.length ? "Voir le score" : "Question suivante"} <ArrowRight size={15} /></button>
        </div>
      )}
    </div>
  );
}

function CoursTab() {
  const [sub, setSub] = useState("groupe");
  const Section = ({ title, children }) => <h3 className="text-sm font-semibold text-indigo-700 mt-1 mb-1">{title}</h3>;

  const render = () => {
    switch (sub) {
      case "groupe": return (
        <div className="space-y-4">
          <Card title="Qu'est-ce qu'un groupe ?" icon={<Building2 size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Un <strong>groupe</strong> est un ensemble d'entreprises juridiquement indépendantes, mais placées sous une direction unique. Chaque société garde sa personnalité juridique et tient sa propre comptabilité ; le groupe, lui, n'a pas de personnalité juridique.</p>
            <div className="grid sm:grid-cols-3 gap-2 mt-3">
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Société mère (M)</div><p className="text-xs text-slate-500 mt-1">Au sommet du groupe ; contrôle les filiales. Holding pure (que des participations) ou mixte (+ activité propre).</p></div>
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Filiale (F)</div><p className="text-xs text-slate-500 mt-1">Entreprise contrôlée par la mère.</p></div>
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Contrôle</div><p className="text-xs text-slate-500 mt-1">Pouvoir de diriger les politiques financière et opérationnelle. Normalement &gt; 50 % des voix ; parfois moins (convention, droit de nommer la direction, droits de vote potentiels).</p></div>
            </div>
            <Note type="info">Un groupe peut compter <strong>plusieurs niveaux</strong> : une filiale peut elle-même détenir des sous-filiales (ex. une mère détient 80 % d'une société qui détient 60 % d'une autre → contrôle indirect).</Note>
          </Card>
          <Card title="Exemple : un groupe à plusieurs niveaux" icon={<Network size={18} className="text-slate-600" />}>
            <p className="text-sm text-slate-600 mb-2">La Holding contrôle trois filiales. L'une d'elles (Eaux minérales) détient à son tour deux <strong>sous-filiales</strong> : Holding les contrôle <strong>indirectement</strong>. Les six sociétés entrent dans le périmètre.</p>
            <div className="overflow-x-auto">
              <svg viewBox="0 0 720 230" className="w-full">
                <defs><marker id="coursArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" /></marker></defs>
                <line x1="360" y1="50" x2="95" y2="90" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#coursArrow)" />
                <line x1="360" y1="50" x2="360" y2="90" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#coursArrow)" />
                <line x1="360" y1="50" x2="625" y2="90" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#coursArrow)" />
                <line x1="360" y1="134" x2="280" y2="174" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#coursArrow)" />
                <line x1="360" y1="134" x2="450" y2="174" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#coursArrow)" />
                {[["227", "70", "100 %"], ["360", "70", "80 %"], ["492", "70", "51 %"], ["316", "154", "100 %"], ["409", "154", "60 %"]].map((p, i) => (
                  <g key={i}><rect x={Number(p[0]) - 18} y={Number(p[1]) - 9} width="36" height="18" rx="4" fill="#fff" stroke="#cbd5e1" /><text x={p[0]} y={Number(p[1]) + 3} textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">{p[2]}</text></g>
                ))}
                <rect x="295" y="8" width="130" height="42" rx="8" fill="#4f46e5" /><text x="360" y="33" textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">Holding (mère)</text>
                <rect x="30" y="92" width="130" height="42" rx="8" fill="#334155" /><text x="95" y="117" textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">Frigo</text>
                <rect x="295" y="92" width="130" height="42" rx="8" fill="#334155" /><text x="360" y="113" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">Eaux minérales</text><text x="360" y="127" textAnchor="middle" fontSize="9" fill="#cbd5e1">sous-holding</text>
                <rect x="560" y="92" width="130" height="42" rx="8" fill="#334155" /><text x="625" y="117" textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">Café</text>
                <rect x="215" y="176" width="130" height="42" rx="8" fill="#475569" /><text x="280" y="201" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">San Pellegro</text>
                <rect x="385" y="176" width="130" height="42" rx="8" fill="#475569" /><text x="450" y="201" textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">Vitelli</text>
              </svg>
            </div>
            <Note type="info">Holding détient <strong>indirectement 48 %</strong> du capital de Vitelli (80 % × 60 %), mais en contrôle <strong>100 % des voix</strong> via Eaux minérales — d'où la distinction <strong>% de contrôle / % d'intérêt</strong> (voir l'onglet « Mon périmètre »).</Note>
          </Card>
          <Card title="Pourquoi des comptes consolidés ?" icon={<FileText size={18} className="text-slate-600" />}>
            <p className="text-sm text-slate-600">Les comptes <strong>individuels</strong> servent à la distribution du bénéfice et à l'imposition, mais ils sont faussés par les opérations internes (prix de transfert, dividendes, bénéfices fictifs). Les <strong>comptes consolidés</strong> présentent le groupe « comme s'il ne s'agissait que d'une seule entreprise ». L'ensemble des sociétés intégrées forme le <strong>périmètre de consolidation</strong>.</p>
            <Section>Les 5 parties des comptes de groupe (Swiss GAAP RPC)</Section>
            <div className="grid sm:grid-cols-5 gap-2">
              {["Bilan", "Compte de résultat", "Tableau des flux de trésorerie", "Tableau de variation des fonds propres", "Annexe"].map((x, i) => (
                <div key={i} className="rounded-lg bg-indigo-50 border border-indigo-100 p-2 text-xs text-indigo-700 font-medium text-center">{x}</div>
              ))}
            </div>
          </Card>
          <Card title="Bases légales & référentiels (Suisse)" icon={<Scale size={18} className="text-slate-600" />}>
            <p className="text-sm text-slate-600">Le Code des obligations (titre 32e, art. 957 ss) pose les règles. L'obligation de consolider naît à l'<strong>art. 963</strong> (une société qui en contrôle d'autres) ; une <strong>dispense de taille</strong> existe (art. 963a) tant que deux des trois seuils ne sont pas dépassés deux ans de suite : <strong>total du bilan 20 mio</strong>, <strong>chiffre d'affaires 40 mio</strong>, <strong>250 emplois</strong>. Les sociétés cotées doivent en plus appliquer une norme reconnue (art. 963b).</p>
            <div className="grid sm:grid-cols-3 gap-2 mt-3">
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">CO (comptes individuels)</div><p className="text-xs text-slate-500 mt-1">Principe de <strong>prudence</strong> ; réserves latentes autorisées ; protège le créancier.</p></div>
              <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3"><div className="text-xs font-semibold text-indigo-700">Swiss GAAP RPC</div><p className="text-xs text-slate-600 mt-1">Principe de <strong>sincérité</strong> (true &amp; fair view) ; pas de réserves latentes arbitraires ; informe l'investisseur. ~200 pages.</p></div>
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">IFRS / US GAAP</div><p className="text-xs text-slate-500 mt-1">Normes internationales, très détaillées (IFRS ~3000 p., US GAAP ~30 000 p.).</p></div>
            </div>
            <Note type="tip"><strong>Arbre de décision :</strong> contrôle d'autres entreprises ? → seuils dépassés ? → norme reconnue requise (cotée) ? Si oui partout : comptes consolidés selon Swiss GAAP RPC ou IFRS ; sinon selon le CO ; sinon pas d'obligation.</Note>
          </Card>
        </div>
      );

      case "processus": return (
        <div className="space-y-4">
          <Card title="La consolidation en deux temps" icon={<Workflow size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">La consolidation transforme les comptes individuels en comptes de groupe en deux étapes :</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-3">
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">① Cumul</div><p className="text-xs text-slate-500 mt-1">On additionne 100 % des actifs, passifs, charges et produits de toutes les sociétés → un <strong>bilan cumulé</strong> et un compte de résultat cumulé.</p></div>
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">② Éliminations</div><p className="text-xs text-slate-500 mt-1">On supprime toutes les <strong>relations internes</strong> au moyen d'<strong>écritures de consolidation</strong> (participation, créances/dettes, ventes internes, marges internes, dividendes internes).</p></div>
            </div>
          </Card>
          <Card title="La liasse de consolidation" icon={<Table size={18} className="text-slate-600" />}>
            <p className="text-sm text-slate-600">L'outil de travail est la <strong>liasse de consolidation</strong> : un tableau à colonnes <em>Comptes M | Comptes F | Bilan cumulé | Écritures de consolidation (Débit/Crédit) | Groupe</em>. Chaque poste circule de gauche à droite ; les écritures de consolidation s'inscrivent dans les colonnes Débit/Crédit, et la dernière colonne donne les comptes de groupe.</p>
            <Note type="info">Comme les comptes consolidés ne sont pas tenus en continu, le <strong>bilan</strong> et le <strong>compte de résultat</strong> forment deux cercles fermés séparés : le résultat se retrouve donc à la fois au bilan (« Bénéfice Bilan ») et au compte de résultat (« Bénéfice CR »).</Note>
          </Card>
          <Card title="Liasse interactive — active les écritures" icon={<Table size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600 mb-1">Un petit groupe M + F (M détient 100 % de F, avec un goodwill, un compte courant interne et une marge dans le stock). <strong>Active chaque écriture</strong> et regarde la colonne « Groupe » se construire jusqu'à un bilan équilibré.</p>
            <LiasseWidget />
          </Card>
        </div>
      );

      case "capital": return (
        <div className="space-y-4">
          <Card title="Consolidation du capital" icon={<Coins size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">La relation interne qui revient dans tous les groupes est la <strong>participation de la mère dans la filiale</strong>. La <strong>consolidation du capital</strong> la fait disparaître : on <strong>compense le prix d'acquisition de la mère avec les fonds propres de la filiale</strong> à la date d'acquisition. Le prix payé coïncide rarement avec les fonds propres : il faut distinguer trois cas.</p>
          </Card>
          <Card title="Atelier interactif — change les chiffres" icon={<Calculator size={18} className="text-slate-600" />}>
            <CapitalConsoWidget />
          </Card>
          <Card title="Récapitulatif des trois cas" icon={<ListChecks size={18} className="text-slate-600" />}>
            <div className="grid sm:grid-cols-3 gap-2">
              <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-3"><div className="text-xs font-semibold text-emerald-700">Aucune différence</div><p className="text-xs text-slate-600 mt-1">Prix = fonds propres. Surtout lors des fondations de filiales.</p></div>
              <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3"><div className="text-xs font-semibold text-indigo-700">Goodwill</div><p className="text-xs text-slate-600 mt-1">Prix &gt; fonds propres. Le cas normal des acquisitions : on paie un surplus (synergies, savoir-faire…).</p></div>
              <div className="rounded-lg border border-amber-100 bg-amber-50 p-3"><div className="text-xs font-semibold text-amber-700">Badwill</div><p className="text-xs text-slate-600 mt-1">Prix &lt; fonds propres (bonne affaire). Rare ; souvent une cible en difficulté.</p></div>
            </div>
            <Note type="info">Le traitement du goodwill est <strong>la</strong> grande divergence : Swiss GAAP <strong>Benchmark</strong> (activé + amorti 5 ans), <strong>Alternative</strong> (compensé avec les fonds propres + annexe), ou <strong>IFRS</strong> (activé, jamais amorti, test de dépréciation).</Note>
            <Section>Impact sur la rentabilité des fonds propres (ROE)</Section>
            <p className="text-sm text-slate-600">Pour une même acquisition, le choix change le résultat <em>et</em> les fonds propres, donc le ROE affiché (exemple chiffré du cours) :</p>
            <div className="grid sm:grid-cols-3 gap-2 mt-2">
              <div className="rounded-lg border border-slate-200 p-3 text-center"><div className="text-xs text-slate-500">Benchmark (amorti)</div><div className="text-lg font-bold text-slate-700">8,6 %</div><div className="text-xs text-slate-400">charge d'amort. → résultat plus faible</div></div>
              <div className="rounded-lg border border-slate-200 p-3 text-center"><div className="text-xs text-slate-500">Alternative (compensé)</div><div className="text-lg font-bold text-slate-700">15,2 %</div><div className="text-xs text-slate-400">fonds propres réduits, pas de charge</div></div>
              <div className="rounded-lg border border-slate-200 p-3 text-center"><div className="text-xs text-slate-500">IFRS (non amorti)</div><div className="text-lg font-bold text-slate-700">12,2 %</div><div className="text-xs text-slate-400">pas de charge, fonds propres intacts</div></div>
            </div>
          </Card>
        </div>
      );

      case "fp": return (
        <div className="space-y-4">
          <Card title="Structuration des fonds propres" icon={<Layers size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Pour bien lire la consolidation du capital, on présente le capital-actions à part et on décompose les réserves. La structure diffère légèrement entre le CO et les Swiss GAAP RPC.</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-3">
              <div className="rounded-lg border border-slate-200 p-3">
                <div className="text-xs font-semibold text-slate-700 mb-1">Selon le Code des obligations</div>
                <ul className="text-xs text-slate-500 space-y-1 list-disc pl-4"><li>Réserve légale issue du capital (agio / prime d'émission)</li><li>Réserve légale issue du bénéfice</li><li>Réserves facultatives issues du bénéfice</li><li>Bénéfice reporté</li></ul>
              </div>
              <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3">
                <div className="text-xs font-semibold text-indigo-700 mb-1">Selon les Swiss GAAP RPC</div>
                <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4"><li><strong>Réserves issues du capital</strong> (agio des augmentations de capital). En consolidation, les réserves de la filiale présentes <em>à l'acquisition</em> sont considérées comme « achetées » → reclassées en réserves issues du capital.</li><li><strong>Réserves issues du bénéfice</strong> (bénéfices thésaurisés, non distribués). Pas de distinction légale/facultative.</li></ul>
              </div>
            </div>
            <Note type="tip">Idée clé : à la date d'acquisition, tout ce que la filiale possède en réserves a été « payé » via le prix → ces réserves rejoignent les réserves <strong>issues du capital</strong>. Les bénéfices générés <strong>après</strong> l'acquisition alimentent les réserves issues du bénéfice (part du groupe).</Note>
          </Card>
        </div>
      );

      case "recip": return (
        <div className="space-y-4">
          <Card title="Éliminer les opérations réciproques" icon={<Repeat size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Entre sociétés du groupe, les opérations internes ne provoqueraient, pour une entreprise unique, ni dette/créance ni charge/produit. On les élimine donc intégralement.</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-3">
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Postes du bilan</div><p className="text-xs text-slate-500 mt-1">Comptes courants internes, prêts/emprunts, créances et dettes pour livraisons (L&amp;P), comptes de régularisation, corrections de valeur sur créances internes.</p></div>
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Postes du compte de résultat</div><p className="text-xs text-slate-500 mt-1">Ventes/achats internes, intérêts internes, frais de gestion (management fees), frais de licence.</p></div>
            </div>
          </Card>
          <Card title="Exemples d'écritures" icon={<Banknote size={18} className="text-slate-600" />}>
            <div className="space-y-3">
              <Journal n="1" title="Compensation des comptes courants réciproques" lines={[{ compte: "Compte courant avec F", debit: 10 }, { compte: "Compte courant avec M", credit: 10 }]} />
              <CoursPourquoi lines={[{ sens: "D", compte: "Compte courant (dette interne)", why: "on annule la dette d'une société envers l'autre." }, { sens: "C", compte: "Compte courant (créance interne)", why: "on annule la créance correspondante : à l'intérieur du groupe, elles s'annulent." }]} />
              <Journal n="2" title="Prêt interne rémunéré (intérêts)" lines={[{ compte: "Emprunt de M", debit: 20 }, { compte: "Prêt à F", credit: 20 }]} note="Le prêt et l'emprunt internes se compensent ; les intérêts internes (Débit Produits financiers / Crédit Charges financières) sont aussi neutralisés." />
              <Journal n="3" title="Chiffre d'affaires interne (livraison de marchandises)" lines={[{ compte: "Ventes de marchandises", debit: 50 }, { compte: "Charges de marchandises", credit: 50 }]} />
              <CoursPourquoi lines={[{ sens: "D", compte: "Ventes de marchandises", why: "on annule le produit de vente réalisé en interne (il n'existe pas pour le groupe)." }, { sens: "C", compte: "Charges de marchandises", why: "on annule l'achat correspondant chez l'autre société. Effet nul sur le résultat (mêmes montants)." }]} />
            </div>
          </Card>
        </div>
      );

      case "benef": return (
        <div className="space-y-4">
          <Card title="Éliminer les bénéfices internes non réalisés" icon={<TrendingDown size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Une livraison interne se fait au prix du marché, donc avec une marge. Pour le groupe, ce bénéfice n'est <strong>réalisé</strong> que lorsque le bien quitte le périmètre (revente à un tiers). Tant que le bien dort dans un stock interne, sa marge est un <strong>bénéfice intermédiaire non réalisé</strong> à éliminer : le stock doit être ramené au <strong>coût de production du groupe</strong>.</p>
          </Card>
          <Card title="Atelier interactif — marge dans le stock" icon={<Calculator size={18} className="text-slate-600" />}>
            <ICProfitWidget />
          </Card>
          <Card title="Trois situations" icon={<Package size={18} className="text-slate-600" />}>
            <div className="space-y-3">
              <div><div className="text-xs font-semibold text-slate-700">Marchandises commerciales</div><p className="text-xs text-slate-500">Achetées puis revendues. On élimine le CA interne et la marge dans le stock encore détenu.</p></div>
              <div><div className="text-xs font-semibold text-slate-700">Produits fabriqués revendus</div><p className="text-xs text-slate-500">Le destinataire les comptabilise comme marchandises : il faut <strong>transférer</strong> le CA en « ventes de produits fabriqués », extourner la correction d'état du stock, puis enregistrer la variation des stocks de produits fabriqués.</p></div>
              <div><div className="text-xs font-semibold text-slate-700">Actifs immobilisés (ex. machine)</div><p className="text-xs text-slate-500">L'acheteur active la machine à son prix d'achat. Pour le groupe c'est une <strong>prestation à soi-même</strong> aux coûts de production → on extourne la livraison, on active la prestation, et on <strong>corrige l'amortissement</strong> calculé sur la plus-value interne.</p></div>
              <Journal n="Imm" title="Bénéfice interne sur une immobilisation (extrait)" lines={[{ compte: "Ventes de produits fabriqués", debit: 200 }, { compte: "Immobilisations corporelles", credit: 200 }, { compte: "Immobilisations corporelles", debit: 160 }, { compte: "Produits des prestations à soi-même", credit: 160 }]} note="On extourne la livraison interne (200) et on réactive la machine au coût de production du groupe (160). La différence d'amortissement est ensuite corrigée avec effet sur le résultat." />
            </div>
          </Card>
          <Card title="Distribution de dividendes intragroupe" icon={<Banknote size={18} className="text-slate-600" />}>
            <Journal n="Div" title="Élimination du dividende interne" lines={[{ compte: "Produits des participations", debit: 12 }, { compte: "Réserves issues du bénéfice", credit: 12 }]} />
            <CoursPourquoi lines={[{ sens: "D", compte: "Produits des participations", why: "le dividende reçu par M provient d'un bénéfice de F déjà comptabilisé avant : pour le groupe, c'est une distribution à soi-même → on annule le produit." }, { sens: "C", compte: "Réserves issues du bénéfice", why: "on rétablit les réserves de F à leur niveau d'avant distribution (le bénéfice n'a fait que changer de poche dans le groupe)." }]} />
          </Card>
        </div>
      );

      case "subseq": return (
        <div className="space-y-4">
          <Card title="Les années suivantes (consolidation subséquente)" icon={<Repeat size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">La première intégration d'une filiale est la <strong>première consolidation</strong> ; toutes les suivantes sont des <strong>consolidations subséquentes</strong>. Comme les comptes consolidés ne sont pas tenus en continu, on repart chaque année des comptes individuels cumulés et on refait les écritures.</p>
            <Section>Principe pour le goodwill et les marges internes</Section>
            <p className="text-sm text-slate-600">Les effets des <strong>années antérieures</strong> (amortissements de goodwill déjà passés, marges internes déjà éliminées) sont rejoués <strong>sans toucher le résultat</strong> de l'exercice : on passe par les <strong>réserves issues du bénéfice</strong>. Seul l'effet de <strong>l'année en cours</strong> est porté au résultat.</p>
            <Journal n="GW" title="Goodwill en année subséquente" lines={[{ compte: "Réserves issues du bénéfice (amort. années précédentes)", debit: 6 }, { compte: "Amortissement du goodwill (année en cours)", debit: 6 }, { compte: "Goodwill", credit: 12 }]} note="L'amortissement cumulé des exercices passés (6) passe par les réserves — neutre sur le résultat — ; celui de l'année (6) passe en charge." />
            <Note type="info">En cas d'<strong>augmentation de capital</strong> ultérieure de la filiale (capital + agio), les nouveaux fonds propres sont compensés avec la participation augmentée de la mère. Le goodwill, lui, ne bouge pas.</Note>
            <Note type="info"><strong>Dividendes intragroupe :</strong> en année subséquente, seule la distribution de l'<strong>exercice en cours</strong> est éliminée. Celles des années antérieures ne demandent aucune écriture — l'effet (réserves de F réduites / réserves de M augmentées) s'est déjà compensé dans les comptes cumulés.</Note>
          </Card>
        </div>
      );

      case "apur": return (
        <div className="space-y-4">
          <Card title="Apurement : du Bilan commercial 1 au Bilan commercial 2" icon={<Table size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Jusqu'ici on supposait les comptes individuels déjà homogènes. En pratique il faut les <strong>apurer</strong> (homogénéiser) :</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-3">
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Bilan commercial 1 (BC1)</div><p className="text-xs text-slate-500 mt-1">Comptes locaux / fiscaux ; servent à la distribution du bénéfice.</p></div>
              <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3"><div className="text-xs font-semibold text-indigo-700">Bilan commercial 2 (BC2)</div><p className="text-xs text-slate-600 mt-1">Comptes harmonisés selon les principes du groupe → <strong>base des comptes consolidés</strong>.</p></div>
            </div>
            <Note type="info">Un <strong>manuel de consolidation</strong> fixe la date de clôture commune, le plan comptable du groupe et les règles d'évaluation.</Note>
          </Card>
          <Card title="Les trois volets de l'apurement" icon={<ListChecks size={18} className="text-slate-600" />}>
            <div className="space-y-2">
              <div><div className="text-xs font-semibold text-slate-700">① Différences de rapprochement (intercompany)</div><p className="text-xs text-slate-500">Montants réciproques qui ne coïncident pas : écriture oubliée d'un côté, transactions « en transit » juste avant la clôture (comptes <em>Fonds en transit</em>, <em>Marchandises en transit</em>), corrections de valeur sur créances internes. On corrige pour faire coïncider créancier et débiteur.</p></div>
              <div><div className="text-xs font-semibold text-slate-700">② Différences de structure</div><p className="text-xs text-slate-500">Reclassements : réserves légales → réserves issues du capital / du bénéfice ; produits ventilés par destinataire (tiers / groupe / parties liées, RPC 15).</p></div>
              <div><div className="text-xs font-semibold text-slate-700">③ Évaluation à la date d'acquisition (PPA)</div><p className="text-xs text-slate-500">On réévalue les actifs et passifs identifiables à leur <strong>juste valeur</strong> (Purchase Price Allocation). Hiérarchie : valeur de marché → valeur de rendement (DCF) → coûts. Les incorporels identifiables non comptabilisés (marque, brevet…) sont reconnus. C'est le BC2 apuré qui sert ensuite au calcul du goodwill.</p></div>
            </div>
            <Note type="tip">Plus on identifie d'actifs (réévaluations, incorporels) lors de la PPA, plus le goodwill « inexpliqué » est faible.</Note>
          </Card>
        </div>
      );

      case "mino": return (
        <div className="space-y-4">
          <Card title="Intérêts minoritaires" icon={<Boxes size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Quand la mère ne détient pas 100 % d'une filiale (mais la contrôle), les autres actionnaires sont <strong>minoritaires</strong>. Comme l'intégration globale reprend 100 % des actifs et passifs de la filiale, il faut isoler la part des minoritaires : <strong>PMF</strong> (parts aux fonds propres) au bilan et <strong>PMB</strong> (parts au bénéfice) au compte de résultat. En IFRS on parle d'<strong>intérêts non contrôlants</strong>.</p>
            <Note type="info">Fonds propres du groupe = fonds propres des actionnaires de la holding + intérêts minoritaires. Les minoritaires sont des copropriétaires, présentés dans les fonds propres (pas en dettes).</Note>
          </Card>
          <Card title="Atelier interactif — filiale partiellement détenue" icon={<Calculator size={18} className="text-slate-600" />}>
            <MinoWidget />
          </Card>
          <Card title="Marge interne quand la filiale a des minoritaires" icon={<TrendingDown size={18} className="text-slate-600" />}>
            <p className="text-sm text-slate-600">Quand on élimine un bénéfice interne non réalisé, on le répartit selon la <strong>structure d'actionnariat de la société qui détient le bien</strong> (le destinataire de la livraison) — c'est l'approche orientée bilan. Exemple : une marge interne de 40 dans un stock.</p>
            <div className="grid md:grid-cols-2 gap-3 mt-3">
              <div>
                <div className="text-xs font-semibold text-slate-700 mb-1">Le bien est chez la mère ou une filiale à 100 %</div>
                <Journal n="a" title="Élimination intégrale (100 %)" lines={[{ compte: "Bénéfice Bilan", debit: 40 }, { compte: "Stock de marchandises", credit: 40 }]} note="Aucun minoritaire concerné : toute la marge revient au groupe." />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-700 mb-1">Le bien est chez une filiale détenue à 80 %</div>
                <Journal n="b" title="Élimination répartie (80 % / 20 %)" lines={[{ compte: "Bénéfice Bilan (80 %)", debit: 32 }, { compte: "PMB Bilan (20 %)", debit: 8 }, { compte: "Stock de marchandises", credit: 40 }]} note="La marge éliminée (40) est partagée : 32 au groupe, 8 aux minoritaires. Côté résultat : Débit Charges de marchandises / Crédit Bénéfice CR 32 et / Crédit PMB CR 8." />
              </div>
            </div>
            <CoursPourquoi lines={[{ sens: "D", compte: "PMB Bilan (20 %)", why: "comme le bien est détenu par une filiale possédée à 80 %, les minoritaires supportent leur part (20 %) de la marge non réalisée — pas seulement les actionnaires de la holding." }, { sens: "C", compte: "Stock", why: "le stock est ramené au coût du groupe, quelle que soit la répartition." }]} />
          </Card>
        </div>
      );

      case "prop": return (
        <div className="space-y-4">
          <Card title="Intégration proportionnelle (coentreprises)" icon={<Boxes size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Une <strong>coentreprise</strong> (joint venture) est une entité sous <strong>contrôle conjoint</strong> : plusieurs partenaires la dirigent ensemble par contrat, aucun ne la contrôle seul. Les Swiss GAAP RPC permettent de l'intégrer par <strong>consolidation proportionnelle</strong> ou par mise en équivalence (chapitre suivant).</p>
            <Section>Règle de la consolidation proportionnelle</Section>
            <p className="text-sm text-slate-600">On reprend dans le bilan et le compte de résultat <strong>uniquement la propre quote-part</strong> de chaque poste de la coentreprise. Conséquence : <strong>pas d'intérêts minoritaires</strong> (on ne prend que sa part). L'élimination des bénéfices internes se fait <strong>au prorata de la participation</strong>.</p>
            <Note type="info">Souvent, une coentreprise est fondée en commun par les partenaires : il n'y a alors ni réévaluation à l'acquisition ni goodwill à déterminer.</Note>
            <Note type="warn">Critique : additionner une quote-part de chaque actif/passif « découpe » des biens physiquement insécables ; et le groupe n'a pas le pouvoir de disposition exclusif. C'est pourquoi <strong>les IFRS ont supprimé</strong> cette méthode (coentreprise → mise en équivalence obligatoire depuis 2013).</Note>
          </Card>
        </div>
      );

      case "mee": return (
        <div className="space-y-4">
          <Card title="Mise en équivalence (equity method)" icon={<GitBranch size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">La mise en équivalence n'est <strong>pas une consolidation</strong> mais un <strong>procédé d'évaluation</strong>. On l'utilise pour les <strong>entreprises associées</strong> (influence notable, en général 20–50 % des voix) et, au choix, pour les coentreprises. La participation tient en <strong>une seule ligne</strong> au bilan.</p>
            <Section>Comment évolue la valeur de mise en équivalence ?</Section>
            <ul className="text-sm text-slate-600 space-y-1 list-disc pl-5">
              <li>Au départ : <strong>coût d'acquisition</strong> (qui contient un goodwill implicite, jamais isolé).</li>
              <li>Chaque année : <strong>+ quote-part de résultat</strong> de l'associée, <strong>− dividendes reçus</strong>, <strong>− amortissement du goodwill</strong> inclus.</li>
            </ul>
            <Note type="info">Au compte de résultat consolidé apparaît une ligne « quote-part de résultat des entreprises associées ». Le <strong>dividende reçu n'est pas un produit</strong> : il réduit la valeur des titres (on récupère une partie de la quote-part déjà comptabilisée).</Note>
            <Journal n="MEE" title="Ajustement de mise en équivalence (extrait, année en cours)" lines={[{ compte: "Participation Société associée", debit: 3 }, { compte: "Bénéfice Bilan", credit: 3 }]} note="La valeur de la participation est augmentée de la quote-part de résultat (nette de l'amortissement du goodwill) ; au compte de résultat : Débit Bénéfice CR / Crédit Produits Société associée." />
          </Card>
          <Card title="Atelier interactif — valeur de mise en équivalence" icon={<Calculator size={18} className="text-slate-600" />}>
            <MEEWidget />
          </Card>
        </div>
      );

      case "synth": return (
        <div className="space-y-4">
          <Card title="Vue d'ensemble : quelle méthode pour quelle participation ?" icon={<Compass size={18} className="text-indigo-600" />} accent="indigo">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-max">
                <thead><tr className="bg-slate-100 text-slate-600 text-xs"><th className="px-3 py-2 text-left font-medium">Type</th><th className="px-3 py-2 text-left font-medium">Lien</th><th className="px-3 py-2 text-left font-medium">Méthode (Swiss GAAP)</th></tr></thead>
                <tbody>
                  <tr className="border-t border-slate-100"><td className="px-3 py-2 font-medium text-slate-700">Filiale</td><td className="px-3 py-2 text-slate-600">Contrôle (majorité des voix)</td><td className="px-3 py-2"><span className="inline-block rounded px-2 py-0.5 text-xs font-medium text-indigo-700 bg-indigo-50">Intégration globale</span></td></tr>
                  <tr className="border-t border-slate-100"><td className="px-3 py-2 font-medium text-slate-700">Coentreprise</td><td className="px-3 py-2 text-slate-600">Contrôle conjoint (contractuel)</td><td className="px-3 py-2"><span className="inline-block rounded px-2 py-0.5 text-xs font-medium text-amber-700 bg-amber-50">Proportionnelle ou MEE</span></td></tr>
                  <tr className="border-t border-slate-100"><td className="px-3 py-2 font-medium text-slate-700">Entreprise associée</td><td className="px-3 py-2 text-slate-600">Influence notable (20–50 %)</td><td className="px-3 py-2"><span className="inline-block rounded px-2 py-0.5 text-xs font-medium text-emerald-700 bg-emerald-50">Mise en équivalence</span></td></tr>
                  <tr className="border-t border-slate-100"><td className="px-3 py-2 font-medium text-slate-700">Placement financier</td><td className="px-3 py-2 text-slate-600">Ni contrôle, ni influence (&lt; 20 %)</td><td className="px-3 py-2"><span className="inline-block rounded px-2 py-0.5 text-xs font-medium text-slate-600 bg-slate-100">Juste valeur ou coût</span></td></tr>
                </tbody>
              </table>
            </div>
          </Card>
          <Card title="Les cinq états financiers consolidés" icon={<FileText size={18} className="text-slate-600" />}>
            <div className="grid sm:grid-cols-5 gap-2">
              {["Bilan", "Compte de résultat", "Flux de trésorerie", "Variation des fonds propres", "Annexe"].map((x, i) => (<div key={i} className="rounded-lg bg-slate-50 border border-slate-200 p-2 text-xs text-slate-600 font-medium text-center">{x}</div>))}
            </div>
            <Section>Tableau de variation des fonds propres</Section>
            <p className="text-sm text-slate-600">Il relie les fonds propres de début et de fin de période (colonnes : capital-actions, réserves issues du capital, réserves issues du bénéfice, total holding, minoritaires) en justifiant chaque variation : augmentation de capital, dividendes, bénéfice, variations du périmètre, compensation de goodwill, écarts de conversion, actions propres.</p>
            <Section>Annexe (Notes)</Section>
            <p className="text-sm text-slate-600">Contient notamment : la norme appliquée et les options retenues (traitement du goodwill, méthode des coentreprises) ; le <strong>périmètre de consolidation</strong> (liste des sociétés, % de capital/voix, méthode) ; le détail des postes (instruments financiers, stocks, impôts différés, tableau des immobilisations, provisions) ; l'<strong>information sectorielle</strong> ; le capital-actions et les actions propres ; les opérations hors bilan ; les transactions avec parties liées ; les <strong>événements postérieurs à la clôture</strong> (avec ou sans ajustement).</p>
          </Card>
        </div>
      );

      case "theorie": return (
        <div className="space-y-4">
          <Card title="Cadre conceptuel & principes" icon={<BookOpen size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Avant les écritures, il y a une <strong>logique</strong>. Les comptes consolidés ont un objectif : donner une <strong>image fidèle</strong> (true &amp; fair view) du patrimoine, de la situation financière et du résultat du groupe, pour éclairer les décisions des investisseurs et des bailleurs de fonds.</p>
            <Section>Hypothèses de base</Section>
            <p className="text-sm text-slate-600"><strong>Continuité d'exploitation</strong> (going concern) et <strong>comptabilité d'engagement</strong> (accrual : on rattache produits et charges à l'exercice, indépendamment des flux de trésorerie).</p>
            <Section>Caractéristiques qualitatives de l'information</Section>
            <div className="grid sm:grid-cols-2 gap-2">
              <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3"><div className="text-xs font-semibold text-indigo-700 mb-1">Fondamentales</div><p className="text-xs text-slate-600"><strong>Pertinence</strong> (utile à la décision, valeur prédictive/confirmative) et <strong>fidélité / fiabilité</strong> (représentation complète, neutre, exempte d'erreur).</p></div>
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700 mb-1">Auxiliaires</div><p className="text-xs text-slate-500"><strong>Comparabilité</strong>, <strong>vérifiabilité</strong>, <strong>rapidité</strong> (timeliness) et <strong>intelligibilité</strong>.</p></div>
            </div>
            <Note type="info"><strong>Substance over form</strong> (prééminence de la réalité économique sur la forme juridique), <strong>importance relative</strong> (matérialité) et contrainte <strong>coût / avantage</strong> encadrent l'ensemble.</Note>
            <Note type="tip"><strong>Deux philosophies</strong> : le CO privilégie la <strong>prudence</strong> et la protection du créancier (réserves latentes admises) ; les Swiss GAAP RPC et les IFRS privilégient la <strong>sincérité</strong> et l'utilité pour l'investisseur (pas de réserves latentes arbitraires). La consolidation selon une norme reconnue relève de la seconde logique.</Note>
          </Card>

          <Card title="Les trois théories de la consolidation" icon={<Compass size={18} className="text-indigo-600" />}>
            <p className="text-sm text-slate-600">Pourquoi présenter les minoritaires dans les fonds propres ? Pourquoi tel calcul du goodwill ? La réponse dépend de la <strong>conception du groupe</strong> que l'on adopte. Trois théories s'opposent.</p>
            <div className="overflow-x-auto mt-3">
              <table className="w-full text-xs min-w-max">
                <thead><tr className="bg-slate-100 text-slate-600"><th className="px-2 py-2 text-left font-medium">Critère</th><th className="px-2 py-2 text-left font-medium">Théorie de l'entité</th><th className="px-2 py-2 text-left font-medium">Théorie de la maison-mère</th><th className="px-2 py-2 text-left font-medium">Théorie du propriétaire</th></tr></thead>
                <tbody>
                  <tr className="border-t border-slate-100"><td className="px-2 py-2 font-medium text-slate-700">Vision du groupe</td><td className="px-2 py-2 text-slate-600">Une entité économique unique, pour <strong>tous</strong> les actionnaires (maj. + min.)</td><td className="px-2 py-2 text-slate-600">Une <strong>extension de la mère</strong>, pour ses seuls actionnaires</td><td className="px-2 py-2 text-slate-600">La mère ne possède que sa <strong>quote-part</strong> des actifs/passifs</td></tr>
                  <tr className="border-t border-slate-100"><td className="px-2 py-2 font-medium text-slate-700">Intérêts minoritaires</td><td className="px-2 py-2 text-slate-600">Dans les <strong>fonds propres</strong> du groupe</td><td className="px-2 py-2 text-slate-600">Poste <strong>distinct</strong> (mezzanine), hors FP au sens strict</td><td className="px-2 py-2 text-slate-600"><strong>Inexistants</strong> (on ne prend que sa part)</td></tr>
                  <tr className="border-t border-slate-100"><td className="px-2 py-2 font-medium text-slate-700">Goodwill</td><td className="px-2 py-2 text-slate-600"><strong>Complet</strong> (y c. part des minoritaires)</td><td className="px-2 py-2 text-slate-600"><strong>Partiel</strong> (part du groupe seulement)</td><td className="px-2 py-2 text-slate-600">Quote-part uniquement</td></tr>
                  <tr className="border-t border-slate-100"><td className="px-2 py-2 font-medium text-slate-700">Bénéfices internes</td><td className="px-2 py-2 text-slate-600">Éliminés à <strong>100 %</strong>, répartis maj. / min.</td><td className="px-2 py-2 text-slate-600"><strong>Aval</strong> : 100 % ; <strong>amont</strong> : quote-part du groupe</td><td className="px-2 py-2 text-slate-600">Au <strong>prorata</strong> de la participation</td></tr>
                  <tr className="border-t border-slate-100"><td className="px-2 py-2 font-medium text-slate-700">Méthode associée</td><td className="px-2 py-2 text-slate-600">Intégration globale (moderne)</td><td className="px-2 py-2 text-slate-600">Intégration globale (classique)</td><td className="px-2 py-2 text-slate-600">Intégration proportionnelle</td></tr>
                </tbody>
              </table>
            </div>
            <Note type="tip">Où se situent les normes ? <strong>IFRS</strong> : théorie de l'<strong>entité</strong> — minoritaires en fonds propres, et <strong>choix</strong> goodwill complet ou partiel par acquisition. <strong>Swiss GAAP RPC</strong> : minoritaires en fonds propres mais goodwill <strong>partiel</strong> et élimination des marges « orientée bilan » → une <strong>entité « modifiée »</strong>. L'<strong>intégration proportionnelle</strong> est l'héritière de la théorie du propriétaire (supprimée en IFRS).</Note>
          </Card>

          <Card title="Goodwill : méthode complète vs partielle" icon={<Coins size={18} className="text-indigo-600" />}>
            <p className="text-sm text-slate-600">Le goodwill est un <strong>écart résiduel</strong> : la part du prix qui ne s'explique par aucun actif identifiable. Le goodwill <strong>généré en interne n'est jamais comptabilisé</strong> — seul le goodwill <strong>acquis</strong> lors d'un regroupement l'est.</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-3">
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700 mb-1">Méthode partielle (Swiss GAAP ; option IFRS)</div><p className="text-xs text-slate-500">Minoritaires évalués à leur <strong>quote-part de l'actif net réévalué</strong>. Goodwill = prix payé − part du groupe dans l'actif net. On ne reconnaît <strong>que le goodwill du groupe</strong>.</p></div>
              <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3"><div className="text-xs font-semibold text-indigo-700 mb-1">Méthode complète / full (option IFRS)</div><p className="text-xs text-slate-600">Minoritaires évalués à leur <strong>juste valeur</strong> (goodwill des minoritaires inclus). Goodwill = (contrepartie + JV des minoritaires) − actif net identifiable.</p></div>
            </div>
            <Section>Illustration — acquisition de 80 %</Section>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-max">
                <thead><tr className="bg-slate-100 text-slate-500 text-xs"><th className="px-3 py-1.5 text-left font-medium">Élément</th><th className="px-3 py-1.5 text-right font-medium">Méthode partielle</th><th className="px-3 py-1.5 text-right font-medium">Méthode complète</th></tr></thead>
                <tbody>
                  <tr className="border-t border-slate-100"><td className="px-3 py-1.5 text-slate-600">Actif net identifiable (juste valeur)</td><td className="px-3 py-1.5 text-right tabular-nums">1 000</td><td className="px-3 py-1.5 text-right tabular-nums">1 000</td></tr>
                  <tr className="border-t border-slate-100"><td className="px-3 py-1.5 text-slate-600">Contrepartie versée (80 %)</td><td className="px-3 py-1.5 text-right tabular-nums">900</td><td className="px-3 py-1.5 text-right tabular-nums">900</td></tr>
                  <tr className="border-t border-slate-100"><td className="px-3 py-1.5 text-slate-600">Intérêts minoritaires (20 %)</td><td className="px-3 py-1.5 text-right tabular-nums">200 <span className="text-slate-400">(20 % × 1 000)</span></td><td className="px-3 py-1.5 text-right tabular-nums">230 <span className="text-slate-400">(juste valeur)</span></td></tr>
                  <tr className="border-t border-slate-100 font-semibold text-slate-800 bg-indigo-50"><td className="px-3 py-1.5">Goodwill</td><td className="px-3 py-1.5 text-right tabular-nums">100</td><td className="px-3 py-1.5 text-right tabular-nums">130</td></tr>
                </tbody>
              </table>
            </div>
            <Note type="info">Les <strong>30</strong> d'écart = le goodwill attribué aux minoritaires. Ils gonflent <strong>à la fois</strong> le goodwill (actif) et les minoritaires (fonds propres) : l'actif net du groupe hors goodwill est inchangé, mais le bilan est « brut » des deux côtés.</Note>
          </Card>

          <Card title="La notion de contrôle, en profondeur" icon={<GitBranch size={18} className="text-indigo-600" />}>
            <p className="text-sm text-slate-600">Le contrôle est le <strong>fait générateur</strong> de l'intégration globale. Les IFRS (IFRS 10) en donnent un <strong>modèle unique</strong> : il y a contrôle quand on réunit (1) le <strong>pouvoir</strong> sur l'entité, (2) une <strong>exposition aux rendements variables</strong>, et (3) la <strong>capacité d'utiliser ce pouvoir pour influer</strong> sur ces rendements.</p>
            <div className="grid sm:grid-cols-3 gap-2 mt-3">
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Contrôle de droit</div><p className="text-xs text-slate-500 mt-1">Majorité des droits de vote (&gt; 50 %), directement ou indirectement.</p></div>
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Contrôle de fait</div><p className="text-xs text-slate-500 mt-1">Moins de 50 % mais contrôle effectif : actionnariat dispersé, accords avec d'autres actionnaires, droits de vote potentiels exerçables.</p></div>
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Entités structurées</div><p className="text-xs text-slate-500 mt-1">Véhicules ad hoc (SPE) : le contrôle découle de la <strong>conception</strong> et des <strong>risques / avantages</strong>, même sans droits de vote.</p></div>
            </div>
            <Note type="info">Les <strong>Swiss GAAP RPC 30</strong> retiennent une définition voisine : contrôle = majorité directe ou indirecte des voix, <strong>ou</strong> toute autre possibilité d'exercer une influence dominante.</Note>
          </Card>

          <Card title="Principe de réalisation & opérations amont / aval" icon={<TrendingDown size={18} className="text-indigo-600" />}>
            <p className="text-sm text-slate-600">Fondement de l'élimination des marges internes : pour le groupe, un bénéfice n'est <strong>réalisé</strong> qu'au moment où le bien <strong>quitte le périmètre</strong> (vente à un tiers). Tant qu'il circule en interne, c'est un simple déplacement.</p>
            <div className="grid sm:grid-cols-2 gap-2 mt-3">
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Aval (downstream)</div><p className="text-xs text-slate-500 mt-1">Mère → filiale. Le vendeur est la mère : la marge non réalisée concerne en principe les seuls actionnaires du groupe.</p></div>
              <div className="rounded-lg border border-slate-200 p-3"><div className="text-xs font-semibold text-slate-700">Amont (upstream)</div><p className="text-xs text-slate-500 mt-1">Filiale → mère. Le vendeur est une filiale : si elle a des minoritaires, ceux-ci supportent leur part de l'élimination.</p></div>
            </div>
            <Note type="tip">Le manuel applique l'<strong>approche orientée bilan</strong> : la marge est éliminée selon l'<strong>actionnariat de la société qui détient le bien</strong> en stock (d'où le partage 80 % / 20 % du chapitre 9), ce qui revient au même résultat que le raisonnement amont / aval.</Note>
            <Note type="info">En toute rigueur, l'élimination d'un bénéfice interne fait naître un <strong>impôt différé</strong> (le fisc local a déjà imposé le bénéfice, pas encore réalisé pour le groupe) — un raffinement traité séparément.</Note>
          </Card>
        </div>
      );

      case "exo": return (
        <div className="space-y-4">
          <Card title="Entraînement — pose la bonne écriture" icon={<GraduationCap size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Pour chaque situation, choisis le compte à <strong>débiter</strong> et celui à <strong>créditer</strong>, puis vérifie. Objectif : ancrer le réflexe « pourquoi débit / pourquoi crédit » par la pratique (le rappel actif fixe bien mieux que la relecture).</p>
          </Card>
          <Card title="Quiz des écritures de consolidation" icon={<ListChecks size={18} className="text-slate-600" />}>
            <EcritureExercice />
          </Card>
        </div>
      );

      default: return null;
    }
  };

  const idx = COURS_CHAPITRES.findIndex(x => x.id === sub);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-5">
        <div className="flex items-center gap-2 text-indigo-800 font-semibold text-lg"><GraduationCap size={22} /> Cours complet — Consolidation (Swiss GAAP RPC)</div>
        <p className="text-sm text-slate-600 mt-1">Tout le cours, du groupe à l'annexe, expliqué pas à pas avec les écritures et le « pourquoi débit / pourquoi crédit ». Navigue par chapitre ci-dessous.</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {COURS_CHAPITRES.map(c => (
          <button key={c.id} onClick={() => setSub(c.id)} className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${sub === c.id ? "border-indigo-500 bg-indigo-600 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>{c.label}</button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${((idx + 1) / COURS_CHAPITRES.length) * 100}%` }} /></div>
        <span className="text-xs text-slate-400 shrink-0">Chapitre {idx + 1} / {COURS_CHAPITRES.length}</span>
      </div>
      {render()}
      <div className="flex items-center justify-between gap-2 pt-2">
        <button disabled={idx <= 0} onClick={() => idx > 0 && setSub(COURS_CHAPITRES[idx - 1].id)} className={`inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg border ${idx <= 0 ? "border-slate-100 text-slate-300 cursor-not-allowed" : "border-slate-300 text-slate-600 hover:bg-slate-50"}`}><ArrowLeft size={15} /> {idx > 0 ? COURS_CHAPITRES[idx - 1].label.replace(/^\d+ · /, "") : "Précédent"}</button>
        <button disabled={idx >= COURS_CHAPITRES.length - 1} onClick={() => idx < COURS_CHAPITRES.length - 1 && setSub(COURS_CHAPITRES[idx + 1].id)} className={`inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg border ${idx >= COURS_CHAPITRES.length - 1 ? "border-slate-100 text-slate-300 cursor-not-allowed" : "border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-700"}`}>{idx < COURS_CHAPITRES.length - 1 ? COURS_CHAPITRES[idx + 1].label.replace(/^\d+ · /, "") : "Fin"} <ArrowRight size={15} /></button>
      </div>
    </div>
  );
}

export default function App() {
  const [section, setSectionRaw] = useState("overview");
  const [lastPage] = useState(() => { try { return localStorage.getItem("swisscpa_conso_last"); } catch (e) { return null; } });
  const [spaceLast, setSpaceLast] = useState({});
  const setSection = (id) => {
    setSectionRaw(id);
    const sp = consoSpaceOf(id);
    setSpaceLast((m) => ({ ...m, [sp.id]: id }));
    try { if (id !== "overview") localStorage.setItem("swisscpa_conso_last", id); } catch (e) {}
    try { window.scrollTo(0, 0); } catch (e) {}
  };
  const [path, setPath] = useState(null);
  const [step, setStep] = useState(0);
  const [ue4, setUe4] = useState(false);
  const [d, setD] = useState(PRESET);
  const [opt, setOpt] = useState({ method: "partial", ref: "swissgaap", gwTreat: "capitalise", amort: 5 });
  const u = (k) => (v) => setD((p) => ({ ...p, [k]: v }));
  const c = compute(d, opt);
  const last = path ? STEPS[path].length - 1 : 0;

  const LESSONS = (typeof window !== "undefined" && window.__CONSO_LESSONS__) || { ifrs: { lessons: [] }, swissgaap: { lessons: [] } };
  const [ifrsOpen, setIfrsOpen] = useState(null);
  const [sgOpen, setSgOpen] = useState(null);
  const consoGoLesson = (code) => {
    const inIfrs = ((LESSONS.ifrs && LESSONS.ifrs.lessons) || []).some((l) => l.code === code);
    if (inIfrs) { setSection("ifrs"); setIfrsOpen(code); }
    else { setSection("swissgaap"); setSgOpen(code); }
    try { window.scrollTo(0, 0); } catch (e) {}
  };
  if (typeof window !== "undefined") window.__consoGoToLesson = consoGoLesson;

  const RefSwitch = () => (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-slate-500">Référentiel :</span>
      <div className="flex rounded-lg border border-slate-300 overflow-hidden text-xs">
        <button onClick={() => setOpt({ ...opt, ref: "ifrs", gwTreat: "capitalise" })} className={`px-3 py-1 ${opt.ref === "ifrs" ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>IFRS</button>
        <button onClick={() => setOpt({ ...opt, ref: "swissgaap" })} className={`px-3 py-1 ${opt.ref === "swissgaap" ? "bg-red-600 text-white" : "bg-white text-slate-600"}`}>Swiss GAAP</button>
      </div>
    </div>
  );
  const MethodSwitch = () => (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-slate-500">Goodwill :</span>
      <div className="flex rounded-lg border border-slate-300 overflow-hidden text-xs">
        <button onClick={() => setOpt({ ...opt, method: "partial" })} className={`px-3 py-1 ${opt.method === "partial" ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>Partiel</button>
        <button onClick={() => setOpt({ ...opt, method: "full" })} className={`px-3 py-1 ${opt.method === "full" ? "bg-emerald-600 text-white" : "bg-white text-slate-600"}`}>Complet</button>
      </div>
    </div>
  );

  const exclusif = () => {
    switch (step) {
      case 0: return (
        <div className="space-y-5">
          <div className="grid lg:grid-cols-2 gap-5">
            <Card title="Structure du groupe" icon={<Network size={18} className="text-indigo-600" />} accent="indigo">
              <GroupSchema pct={num(d.pctMere)} kind="exclusif" />
              <Note type="tip">La mère détient {d.pctMere} % : contrôle exclusif → 100 % des actifs/passifs repris, les {fmt(100 - num(d.pctMere))} % restants forment les intérêts minoritaires.</Note>
            </Card>
            <div className="space-y-4">
              <Card title="Acquisition" icon={<Calculator size={18} className="text-indigo-600" />}>
                <Field label="Pourcentage acquis" value={d.pctMere} onChange={u("pctMere")} suffix="%" />
                <Field label="Coût des titres" value={d.prix} onChange={u("prix")} />
                <Field label="Taux d'impôt (différé)" hint="sur l'écart d'évaluation" value={d.taux} onChange={u("taux")} suffix="%" />
              </Card>
              <Card title="Filiale à l'acquisition" icon={<Building2 size={18} className="text-slate-600" />}>
                <Field label="Capital social" value={d.fCap} onChange={u("fCap")} />
                <Field label="Réserves (à l'acquisition)" value={d.fResAcq} onChange={u("fResAcq")} />
                <Field label="Écart d'évaluation" hint="plus-value latente sur actifs" value={d.ecart} onChange={u("ecart")} />
                <Field label="JV des minoritaires" hint="pour le goodwill complet" value={d.jvNci} onChange={u("jvNci")} />
              </Card>
            </div>
            <Card title="Mère à la clôture" icon={<Building2 size={18} className="text-slate-600" />}>
              <Field label="Autres actifs (hors titres)" value={d.mActifs} onChange={u("mActifs")} />
              <Field label="Capital" value={d.mCap} onChange={u("mCap")} />
              <Field label="Réserves" value={d.mRes} onChange={u("mRes")} />
              <Field label="Dettes" value={d.mDettes} onChange={u("mDettes")} />
            </Card>
            <Card title="Filiale à la clôture & intragroupe" icon={<Building2 size={18} className="text-slate-600" />}>
              <Field label="Actifs" value={d.fActifs} onChange={u("fActifs")} />
              <Field label="Réserves (à la clôture)" value={d.fResClot} onChange={u("fResClot")} />
              <Field label="Dettes" value={d.fDettes} onChange={u("fDettes")} />
              <Field label="Créances/dettes réciproques" hint="à éliminer" value={d.creanceIG} onChange={u("creanceIG")} />
              <Field label="Marge interne sur stock" hint="vente mère → filiale" value={d.margeStock} onChange={u("margeStock")} />
            </Card>
          </div>
          <Note type="tip">Voici les deux bilans individuels à consolider. L'assistant va les combiner, écriture après écriture, jusqu'au bilan du groupe (dernière étape).</Note>
          <div className="grid md:grid-cols-2 gap-4">
            <BilanView title="Bilan individuel — Mère" accent="indigo"
              actifs={[{ l: "Autres actifs", v: num(d.mActifs) }, { l: "Titres de participation", v: num(d.prix) }]}
              passifs={[{ l: "Capital", v: num(d.mCap) }, { l: "Réserves", v: num(d.mRes) }, { l: "Dettes", v: num(d.mDettes) }]} />
            <BilanView title="Bilan individuel — Filiale" accent="slate"
              actifs={[{ l: "Actifs", v: num(d.fActifs) }]}
              passifs={[{ l: "Capital", v: num(d.fCap) }, { l: "Réserves (clôture)", v: num(d.fResClot) }, { l: "Dettes", v: num(d.fDettes) }]} />
          </div>
        </div>
      );
      case 1: return (
        <div className="space-y-4">
          <Note type="info">Avant tout calcul, on retraite les comptes des filiales. Voici la <strong>liste exhaustive</strong> par famille. Le retraitement utilisé ici est l'<strong>écart d'évaluation</strong> (famille B).</Note>
          <Card title="Écart d'évaluation appliqué dans cet exemple" icon={<Scale size={18} className="text-emerald-600" />} accent="emerald">
            <Journal n="0" title="Réévaluation des actifs identifiables à la juste valeur"
              lines={[{ compte: "Immobilisations (actif réévalué)", debit: c.ecart }, { compte: "Impôt différé passif (IAS 12)", credit: c.DTL }, { compte: "Écart d'évaluation (capitaux propres)", credit: c.ecartNet }]}
              note={c.DTL > 0 ? `Taux ${d.taux} % → impôt différé passif ${fmt(c.DTL)} ; écart net en capitaux propres ${fmt(c.ecartNet)}.` : "Taux à 0 % : pas d'impôt différé. Mets ~14 % (Genève) pour voir l'effet sur le goodwill."} />
          </Card>
          <Note type="warn">Hypothèses simplificatrices de l'exemple : l'écart d'évaluation porte sur un actif <strong>non amortissable</strong> (sinon son amortissement réduirait les réserves consolidées post-acquisition), et <strong>aucun dividende intragroupe</strong> n'est versé. Ces choix gardent l'exemple lisible sans en fausser la mécanique.</Note>
          {RETRAITEMENTS.map((g) => (
            <div key={g.cat} className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className={`px-4 py-2.5 text-sm font-semibold ${{ indigo: "bg-indigo-50 text-indigo-800", emerald: "bg-emerald-50 text-emerald-800", amber: "bg-amber-50 text-amber-800", red: "bg-red-50 text-red-800", slate: "bg-slate-50 text-slate-700" }[g.color]}`}>{g.cat}</div>
              <ul className="divide-y divide-slate-50">
                {g.items.map((it, i) => (
                  <li key={i} className="px-4 py-2 flex gap-3 flex-wrap sm:flex-nowrap">
                    <span className="text-sm font-medium text-slate-700 sm:w-56 shrink-0">{it[0]}</span>
                    <span className="text-xs text-slate-500 leading-relaxed">{it[1]}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
      case 2: return (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-4 items-center justify-between bg-white rounded-xl border border-slate-200 p-3"><MethodSwitch /><RefSwitch /></div>
          <Card title="Du prix payé au goodwill" icon={<Coins size={18} className="text-indigo-600" />} accent="indigo">
            <div className="space-y-1 text-sm">
              {[["JV de l'actif net identifiable (Cap. + Rés. + Écart net)", c.X], [`Quote-part du groupe (${d.pctMere} %)`, c.qpGroupe], ["Coût d'acquisition", c.prix]].map((r, i) => (
                <div key={i} className="flex justify-between py-1 text-slate-600"><span>{r[0]}</span><span className="tabular-nums">{fmt(r[1])}</span></div>
              ))}
            </div>
            <div className="my-4">
              <SplitBar left={c.qpGroupe} right={Math.max(0, c.gwPartial)} lLabel="Quote-part d'actif net acquise" rLabel="Goodwill" lColor="indigo" rColor="amber" />
              <p className="text-center text-xs text-slate-400 mt-1">Coût d'acquisition = {fmt(c.prix)}</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className={`rounded-lg border p-3 ${!c.full ? "border-indigo-300 bg-indigo-50" : "border-slate-200"}`}>
                <div className="text-xs font-semibold text-indigo-600">Goodwill partiel</div>
                <div className="text-2xl font-bold text-indigo-700 tabular-nums">{fmt(c.gwPartial)}</div>
                <div className="text-xs text-slate-500">NCI = quote-part d'actif net = {fmt(c.qpNci)}</div>
              </div>
              <div className={`rounded-lg border p-3 ${c.full ? "border-emerald-300 bg-emerald-50" : "border-slate-200"}`}>
                <div className="text-xs font-semibold text-emerald-600">Goodwill complet</div>
                <div className="text-2xl font-bold text-emerald-700 tabular-nums">{fmt(c.gwFull)}</div>
                <div className="text-xs text-slate-500">NCI à la JV = {fmt(num(d.jvNci))} (dont {fmt(c.gwFull - c.gwPartial)} de goodwill)</div>
              </div>
            </div>
          </Card>
          {c.gw < 0 && <Note type="warn"><strong>Goodwill négatif (badwill)</strong> : prix &lt; JV acquise. En IFRS, après réexamen, l'écart est un <strong>produit immédiat</strong>.</Note>}
        </div>
      );
      case 3: return (
        <div className="space-y-5">
          <Card title="Répartition des capitaux propres de la filiale" icon={<GitBranch size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-xs text-slate-500 mb-2">À l'acquisition — capitaux propres à la JV = {fmt(c.X)}</p>
            <SplitBar left={c.full ? c.X - c.qpNci : c.qpGroupe} right={c.qpNci} lLabel={`Part groupe (${d.pctMere} %) → éliminée vs titres`} rLabel={`Minoritaires (${fmt(100 - num(d.pctMere))} %)`} />
            <p className="text-xs text-slate-500 mt-4 mb-2">Résultats accumulés depuis l'acquisition = {fmt(c.deltaR)}</p>
            <SplitBar left={c.pct * c.deltaR} right={(1 - c.pct) * c.deltaR} lLabel="Réserves consolidées (groupe)" rLabel="Minoritaires" lColor="indigo" rColor="amber" />
          </Card>
          <div className="space-y-3">
            <Journal n="1" title="Élimination des titres & goodwill (à l'acquisition)"
              lines={[
                { compte: "Capital social (filiale)", debit: num(d.fCap) },
                { compte: "Réserves (à l'acquisition)", debit: num(d.fResAcq) },
                { compte: "Écart d'évaluation", debit: c.ecartNet },
                ...(c.gw >= 0 ? [{ compte: c.compense ? "Réserves consolidées (goodwill compensé)" : "Goodwill", debit: c.gw }] : []),
                { compte: "Titres de participation", credit: c.prix },
                { compte: "Intérêts minoritaires", credit: c.nciAcq },
                ...(c.gw < 0 ? [{ compte: "Produit (badwill)", credit: -c.gw }] : []),
              ]}
              note="On solde les capitaux propres de la filiale à la date d'acquisition contre les titres de la mère ; l'écart résiduel est le goodwill, et la quote-part des autres actionnaires devient l'intérêt minoritaire." />
            <Journal n="2" title="Partage des réserves accumulées depuis l'acquisition"
              lines={[{ compte: "Réserves (filiale, post-acquisition)", debit: c.deltaR }, { compte: "Réserves consolidées (part groupe)", credit: c.pct * c.deltaR }, { compte: "Intérêts minoritaires (quote-part)", credit: (1 - c.pct) * c.deltaR }]}
              note={`Écriture de partage des capitaux propres : les ${fmt(c.deltaR)} de résultats générés depuis la prise de contrôle reviennent au groupe pour ${fmt(c.pct * c.deltaR)} et aux minoritaires pour ${fmt((1 - c.pct) * c.deltaR)}.`} />
          </div>
          {c.compense && <Note type="info">Option Swiss GAAP « compensation » active : le goodwill ({fmt(c.gw)}) est porté en diminution des capitaux propres au lieu de l'actif.</Note>}
        </div>
      );
      case 4: return (
        <div className="space-y-4">
          <Note type="info">Après le cumul, les opérations internes sont comptées en double. On les neutralise pour ne garder que les flux avec l'extérieur.</Note>
          <Journal n="3" title="Élimination des créances / dettes réciproques"
            lines={[{ compte: "Dettes (fournisseur intragroupe)", debit: c.ic }, { compte: "Créances (client intragroupe)", credit: c.ic }]}
            note={`Les ${fmt(c.ic)} de créances et de dettes réciproques disparaissent du bilan consolidé.`} />
          <Journal n="4" title="Élimination de la marge interne sur stock (vente descendante)"
            lines={[{ compte: "Réserves consolidées / Résultat", debit: c.marge }, { compte: "Stocks", credit: c.marge }]}
            note={`La mère a vendu à la filiale avec une marge de ${fmt(c.marge)} ; tant que le stock n'est pas revendu hors groupe, ce profit n'est pas réalisé. Vente ascendante : la marge serait partagée avec les minoritaires.`} />
          <Card title="Autres éliminations classiques" icon={<ListChecks size={18} className="text-slate-600" />}>
            <ul className="text-sm text-slate-600 space-y-1.5">
              {[["Produits / charges réciproques", "Ventes/achats, intérêts, loyers, redevances internes."], ["Dividendes intragroupe", "Le produit chez la mère est éliminé (déjà dans les réserves de la filiale)."], ["Plus-value interne sur immobilisation", "Annulée, avec correction des amortissements ultérieurs."], ["Provisions internes", "Dépréciation de créance ou de titres intragroupe neutralisée."]].map((x, i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 size={16} className="text-slate-300 shrink-0 mt-0.5" /><span><strong className="text-slate-700">{x[0]}</strong> — {x[1]}</span></li>
              ))}
            </ul>
          </Card>
        </div>
      );
      case 5: return (
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-3"><RefSwitch /></div>
          {opt.ref === "ifrs" ? (
            <Card title="Traitement IFRS — goodwill non amorti" icon={<FileText size={18} className="text-indigo-600" />} accent="indigo">
              <p className="text-sm text-slate-600">En IFRS, le goodwill ({fmt(c.gw)}) <strong>reste à l'actif sans amortissement</strong>, avec un <strong>test de dépréciation annuel</strong> (IAS 36) au niveau de l'unité génératrice de trésorerie.</p>
              <Journal n="5" title="Dépréciation du goodwill (uniquement si test négatif)"
                lines={[{ compte: "Perte de valeur (résultat)", debit: 0 }, { compte: "Goodwill", credit: 0 }]}
                note="Comptabilisée seulement si la valeur recouvrable devient inférieure à la valeur comptable. Irréversible pour le goodwill." />
            </Card>
          ) : (
            <Card title="Option Swiss GAAP RPC 30" icon={<FileText size={18} className="text-red-600" />} accent="red">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="text-xs text-slate-500">Méthode :</span>
                <div className="flex rounded-lg border border-slate-300 overflow-hidden text-xs">
                  <button onClick={() => setOpt({ ...opt, gwTreat: "capitalise" })} className={`px-3 py-1 ${opt.gwTreat === "capitalise" ? "bg-red-600 text-white" : "bg-white text-slate-600"}`}>Activé + amorti</button>
                  <button onClick={() => setOpt({ ...opt, gwTreat: "compense" })} className={`px-3 py-1 ${opt.gwTreat === "compense" ? "bg-red-600 text-white" : "bg-white text-slate-600"}`}>Compensé avec fonds propres</button>
                </div>
              </div>
              {opt.gwTreat === "capitalise" ? (
                <>
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="text-sm text-slate-600">Durée</span>
                    <div className="flex rounded-lg border border-slate-300 overflow-hidden text-xs">
                      {[3, 5, 10, 20].map((y) => (<button key={y} onClick={() => setOpt({ ...opt, amort: y })} className={`px-2.5 py-1 ${opt.amort === y ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>{y} ans</button>))}
                    </div>
                  </div>
                  <Journal n="5" title={`Amortissement annuel du goodwill (${opt.amort} ans)`}
                    lines={[{ compte: "Charge d'amortissement (résultat)", debit: c.amortAnnual }, { compte: "Goodwill (amort. cumulés)", credit: c.amortAnnual }]}
                    note={`Goodwill ${fmt(c.gw)} ÷ ${opt.amort} ans = ${fmt(c.amortAnnual)} par an.`} />
                  <div className="mt-3 rounded-lg border border-slate-200 overflow-hidden overflow-x-auto">
                    <table className="w-full text-sm min-w-max">
                      <thead><tr className="bg-slate-100 text-slate-600 text-xs">
                        <th className="px-3 py-1.5 text-left">Année</th><th className="px-3 py-1.5 text-right">Ouverture</th><th className="px-3 py-1.5 text-right">Dotation</th><th className="px-3 py-1.5 text-right">VNC clôture</th>
                      </tr></thead>
                      <tbody>
                        {Array.from({ length: opt.amort }, (_, i) => {
                          const ouv = c.gw - i * c.amortAnnual;
                          return (<tr key={i} className="border-t border-slate-100">
                            <td className="px-3 py-1.5">{i + 1}</td><td className="px-3 py-1.5 text-right tabular-nums">{fmt(ouv)}</td><td className="px-3 py-1.5 text-right tabular-nums">{fmt(c.amortAnnual)}</td><td className="px-3 py-1.5 text-right tabular-nums">{fmt(ouv - c.amortAnnual)}</td>
                          </tr>);
                        })}
                      </tbody>
                    </table>
                  </div>
                  <Note type="info">RPC 30 : durée d'utilité, <strong>usuellement 5 ans, maximum 20</strong>, avec test de dépréciation complémentaire.</Note>
                </>
              ) : (
                <>
                  <Journal n="5" title="Compensation du goodwill avec les capitaux propres (à l'acquisition)"
                    lines={[{ compte: "Réserves consolidées", debit: c.gw }, { compte: "Goodwill (jamais inscrit à l'actif)", credit: c.gw }]}
                    note="Le goodwill est imputé directement sur les fonds propres ; il n'apparaît pas au bilan et n'est pas amorti." />
                  <Note type="warn">L'<strong>annexe doit indiquer l'effet théorique</strong> d'une activation/amortissement (impact sur capitaux propres et résultat).</Note>
                </>
              )}
            </Card>
          )}
        </div>
      );
      case 6: return (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap gap-4 items-center justify-between"><MethodSwitch /><RefSwitch /></div>
          <Note type="tip">Les bilans côte à côte : la <strong>Mère</strong> et la <strong>Filiale</strong> ci-dessous, combinées par les écritures de consolidation, donnent le <strong>bilan du groupe</strong> juste en dessous. Repère ce qui change : les titres disparaissent, le goodwill apparaît, le capital se réduit à celui de la mère, et les minoritaires surgissent au passif.</Note>
          <div className="grid sm:grid-cols-2 gap-4">
            <BilanView title="Mère" accent="indigo"
              actifs={[{ l: "Autres actifs", v: num(d.mActifs) }, { l: "Titres de participation", v: num(d.prix) }]}
              passifs={[{ l: "Capital", v: num(d.mCap) }, { l: "Réserves", v: num(d.mRes) }, { l: "Dettes", v: num(d.mDettes) }]} />
            <BilanView title="Filiale" accent="slate"
              actifs={[{ l: "Actifs", v: num(d.fActifs) }]}
              passifs={[{ l: "Capital", v: num(d.fCap) }, { l: "Réserves (clôture)", v: num(d.fResClot) }, { l: "Dettes", v: num(d.fDettes) }]} />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="bg-slate-800 text-white px-4 py-2.5 flex items-center justify-between">
              <span className="font-semibold flex items-center gap-2"><Banknote size={16} /> Bilan consolidé (Groupe)</span>
              <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${c.okBilan ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{c.okBilan ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}{c.okBilan ? "équilibré" : "déséquilibré"}</span>
            </div>
            <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
              <div className="p-4">
                <div className="text-xs font-semibold uppercase text-slate-400 mb-2">Actif</div>
                {[["Goodwill", c.gwActif], ["Autres actifs (cumul + écart − intragroupe − marge)", c.cActifs]].map((r, i) => (
                  <div key={i} className="flex justify-between py-1.5 text-sm text-slate-700"><span>{r[0]}</span><span className="tabular-nums">{fmt(r[1])}</span></div>
                ))}
                <div className="flex justify-between py-2 mt-1 border-t-2 border-slate-300 font-bold text-slate-900"><span>Total</span><span className="tabular-nums">{fmt(c.totActif)}</span></div>
              </div>
              <div className="p-4">
                <div className="text-xs font-semibold uppercase text-slate-400 mb-2">Passif</div>
                {[["Capital (groupe)", num(d.mCap)], ["Réserves consolidées", c.resConsoFinal], ["Intérêts minoritaires", c.nci], ...(c.DTL > 0 ? [["Impôt différé passif", c.DTL]] : []), ["Dettes (cumul − intragroupe)", num(d.mDettes) + num(d.fDettes) - c.ic]].map((r, i) => (
                  <div key={i} className="flex justify-between py-1.5 text-sm text-slate-700"><span>{r[0]}</span><span className="tabular-nums">{fmt(r[1])}</span></div>
                ))}
                <div className="flex justify-between py-2 mt-1 border-t-2 border-slate-300 font-bold text-slate-900"><span>Total</span><span className="tabular-nums">{fmt(c.totPassif)}</span></div>
              </div>
            </div>
          </div>
          <Note type="tip">Capital = <strong>celui de la mère seule</strong> ; réserves consolidées = réserves mère + part groupe des résultats post-acquisition − marges internes{c.compense ? " − goodwill compensé" : ""} ; minoritaires = leur quote-part de la filiale à la clôture.</Note>
          <Note type="info">Le goodwill est présenté à sa <strong>valeur d'acquisition</strong> (première consolidation) ; son amortissement éventuel (Swiss GAAP) est traité à l'étape précédente. {c.gw < 0 ? "Ici le goodwill est négatif (badwill) : il n'est pas inscrit à l'actif mais comptabilisé en produit, donc logé dans les réserves consolidées." : ""}</Note>
        </div>
      );
      default: return null;
    }
  };

  const notable = () => {
    switch (step) {
      case 0: return (
        <div className="grid lg:grid-cols-2 gap-5">
          <Card title="Structure" icon={<Network size={18} className="text-emerald-600" />} accent="emerald">
            <GroupSchema pct={num(d.pctMere)} kind="notable" />
            <Note type="tip">Influence notable : aucun actif/passif repris, une seule ligne « participations mises en équivalence ».</Note>
          </Card>
          <Card title="Données de la participation" icon={<Calculator size={18} className="text-emerald-600" />}>
            <Field label="Pourcentage détenu" value={d.pctMere} onChange={u("pctMere")} suffix="%" />
            <Field label="Coût d'acquisition des titres" value={d.prix} onChange={u("prix")} />
            <Field label="Capital de l'entité" value={d.fCap} onChange={u("fCap")} />
            <Field label="Réserves à l'acquisition" value={d.fResAcq} onChange={u("fResAcq")} />
            <Field label="Réserves à la clôture" value={d.fResClot} onChange={u("fResClot")} />
            <Field label="Écart d'évaluation" value={d.ecart} onChange={u("ecart")} />
          </Card>
        </div>
      );
      case 1: return (
        <Card title="Valeur d'équivalence à l'acquisition" icon={<Coins size={18} className="text-emerald-600" />} accent="emerald">
          <div className="space-y-1 text-sm">
            {[["Coût d'acquisition", c.prix], [`Quote-part d'actif net acquise (${d.pctMere} %)`, c.qpGroupe], ["Goodwill (inclus dans la valeur des titres)", c.gwEmbeddedME]].map((r, i) => (
              <div key={i} className="flex justify-between py-1.5 text-slate-600"><span>{r[0]}</span><span className="tabular-nums">{fmt(r[1])}</span></div>
            ))}
          </div>
          <Note type="info">En mise en équivalence, le goodwill <strong>n'est pas isolé</strong> : il est compris dans la valeur comptable des titres (jamais amorti en IFRS).</Note>
        </Card>
      );
      case 2: return (
        <div className="space-y-4">
          <Card title="Évolution depuis l'acquisition" icon={<TrendingDown size={18} className="text-emerald-600" />} accent="emerald">
            <div className="space-y-1 text-sm">
              {[["Valeur initiale (coût)", c.prix], [`Quote-part du résultat accumulé (${d.pctMere} % × ${fmt(c.deltaR)})`, c.pct * c.deltaR], ["Valeur d'équivalence à la clôture", c.valME]].map((r, i) => (
                <div key={i} className={`flex justify-between py-1.5 ${i === 2 ? "font-semibold text-emerald-700 border-t border-emerald-100 mt-1 pt-2" : "text-slate-600"}`}><span>{r[0]}</span><span className="tabular-nums">{fmt(r[1])}</span></div>
              ))}
            </div>
          </Card>
          <Journal n="1" title="Réévaluation des titres mis en équivalence"
            lines={[{ compte: "Titres mis en équivalence", debit: c.pct * c.deltaR }, { compte: "Réserves consolidées (quote-part de résultat)", credit: c.pct * c.deltaR }]}
            note="Chaque exercice, la valeur des titres augmente de la quote-part du résultat (et diminue des dividendes reçus, ici nuls)." />
        </div>
      );
      case 3: return (
        <div className="space-y-4">
          <Card title="Présentation dans les comptes consolidés" icon={<FileText size={18} className="text-emerald-600" />} accent="emerald">
            <div className="rounded-lg border border-slate-200 overflow-hidden">
              <div className="bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">Au bilan (une seule ligne)</div>
              <div className="flex justify-between px-3 py-2 text-sm"><span className="text-slate-700">Participations mises en équivalence</span><span className="tabular-nums font-semibold">{fmt(c.valME)}</span></div>
            </div>
            <div className="rounded-lg border border-slate-200 overflow-hidden mt-3">
              <div className="bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">Au compte de résultat</div>
              <div className="flex justify-between px-3 py-2 text-sm"><span className="text-slate-700">Quote-part du résultat des entreprises associées</span><span className="tabular-nums font-semibold">{fmt(c.pct * c.deltaR)}</span></div>
            </div>
          </Card>
          <Note type="tip">Le bilan du groupe = celui de la mère, où les <strong>titres au coût</strong> ({fmt(num(d.prix))}) deviennent une <strong>participation mise en équivalence</strong> ({fmt(c.valME)}). Aucun actif/passif de l'associée n'y entre.</Note>
          <div className="grid md:grid-cols-2 gap-4">
            <BilanView title="Bilan individuel — Mère" accent="slate"
              actifs={[{ l: "Autres actifs", v: num(d.mActifs) }, { l: "Titres de participation", v: num(d.prix) }]}
              passifs={[{ l: "Capital", v: num(d.mCap) }, { l: "Réserves", v: num(d.mRes) }, { l: "Dettes", v: num(d.mDettes) }]} />
            <BilanView title="Bilan consolidé (mise en équivalence)" accent="emerald"
              actifs={[{ l: "Autres actifs", v: num(d.mActifs) }, { l: "Participations mises en équivalence", v: c.valME }]}
              passifs={[{ l: "Capital", v: num(d.mCap) }, { l: "Réserves consolidées", v: num(d.mRes) + c.pct * c.deltaR }, { l: "Dettes", v: num(d.mDettes) }]} />
          </div>
        </div>
      );
      default: return null;
    }
  };

  const conjoint = () => {
    switch (step) {
      case 0: return (
        <div className="grid lg:grid-cols-2 gap-5">
          <Card title="Structure" icon={<GitBranch size={18} className="text-amber-600" />} accent="amber">
            <GroupSchema pct={num(d.pctMere)} kind="conjoint" />
            <Note type="tip">Contrôle conjoint : le traitement diffère fortement entre IFRS et Swiss GAAP.</Note>
          </Card>
          <Card title="Données de la coentreprise" icon={<Calculator size={18} className="text-amber-600" />}>
            <Field label="Quote-part détenue" value={d.pctMere} onChange={u("pctMere")} suffix="%" />
            <Field label="Coût des titres" value={d.prix} onChange={u("prix")} />
            <Field label="Capital" value={d.fCap} onChange={u("fCap")} />
            <Field label="Réserves à l'acquisition" value={d.fResAcq} onChange={u("fResAcq")} />
            <Field label="Réserves à la clôture" value={d.fResClot} onChange={u("fResClot")} />
            <Field label="Actifs de la coentreprise" value={d.fActifs} onChange={u("fActifs")} />
            <Field label="Dettes de la coentreprise" value={d.fDettes} onChange={u("fDettes")} />
            <Field label="Écart d'évaluation" value={d.ecart} onChange={u("ecart")} />
          </Card>
        </div>
      );
      case 1: return (
        <div className="grid md:grid-cols-2 gap-4">
          <Card title="IFRS (IFRS 11 / IAS 28)" icon={<Scale size={18} className="text-indigo-600" />} accent="indigo">
            <p className="text-sm text-slate-600">Une <strong>coentreprise</strong> (droits sur l'actif net) est traitée par <strong>mise en équivalence</strong>. L'intégration proportionnelle est <strong>interdite</strong> pour les coentreprises.</p>
            <div className="mt-3 rounded-lg bg-indigo-50 p-3 text-sm"><div className="flex justify-between"><span className="text-indigo-700">Valeur d'équivalence à la clôture</span><span className="tabular-nums font-semibold text-indigo-800">{fmt(c.valME)}</span></div></div>
            <Note type="info">Si c'est une « activité conjointe » (droits sur les actifs, obligations sur les passifs), on reprend directement sa quote-part d'actifs/passifs.</Note>
          </Card>
          <Card title="Swiss GAAP RPC 30" icon={<Scale size={18} className="text-red-600" />} accent="red">
            <p className="text-sm text-slate-600">L'<strong>intégration proportionnelle est autorisée</strong> : on reprend la quote-part ({d.pctMere} %) de chaque actif et passif. La mise en équivalence reste possible.</p>
            <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm space-y-1">
              <div className="flex justify-between"><span className="text-red-700">Quote-part des actifs repris</span><span className="tabular-nums font-semibold text-red-800">{fmt(c.pct * num(d.fActifs))}</span></div>
              <div className="flex justify-between"><span className="text-red-700">Goodwill (sur la quote-part)</span><span className="tabular-nums font-semibold text-red-800">{fmt(c.gwEmbeddedME)}</span></div>
            </div>
          </Card>
        </div>
      );
      case 2: return (
        <div className="space-y-4">
          <Card title="Intégration proportionnelle — principe" icon={<Layers size={18} className="text-amber-600" />} accent="amber">
            <p className="text-sm text-slate-600 mb-3">On additionne au bilan de la mère la <strong>quote-part</strong> de chaque poste de la coentreprise ({d.pctMere} %), sans intérêts minoritaires.</p>
            <div className="space-y-1 text-sm">
              {[[`Quote-part des actifs (${d.pctMere} %)`, c.pct * num(d.fActifs)], ["Quote-part de l'écart d'évaluation", c.pct * c.ecart], ["Goodwill", c.gwEmbeddedME]].map((r, i) => (
                <div key={i} className="flex justify-between py-1.5 text-slate-600"><span>{r[0]}</span><span className="tabular-nums">{fmt(r[1])}</span></div>
              ))}
            </div>
            <Note type="warn">Méthode <strong>spécifique à Swiss GAAP</strong> pour les coentreprises : interdite en IFRS, où la mise en équivalence s'impose.</Note>
          </Card>
          <Note type="tip">Les bilans : la <strong>coentreprise à 100 %</strong>, puis le <strong>consolidé proportionnel</strong> qui n'en reprend que la quote-part ({d.pctMere} %), sans minoritaires.</Note>
          <div className="grid md:grid-cols-3 gap-4">
            <BilanView title="Mère" accent="slate"
              actifs={[{ l: "Autres actifs", v: num(d.mActifs) }, { l: "Titres", v: num(d.prix) }]}
              passifs={[{ l: "Capital", v: num(d.mCap) }, { l: "Réserves", v: num(d.mRes) }, { l: "Dettes", v: num(d.mDettes) }]} />
            <BilanView title="Coentreprise (100 %)" accent="amber"
              actifs={[{ l: "Actifs", v: num(d.fActifs) }]}
              passifs={[{ l: "Capital", v: num(d.fCap) }, { l: "Réserves (clôture)", v: num(d.fResClot) }, { l: "Dettes", v: num(d.fDettes) }]} />
            <BilanView title="Consolidé (proportionnel)" accent="emerald"
              actifs={[{ l: "Goodwill", v: c.gwEmbeddedME }, { l: "Autres actifs (+ quote-part)", v: num(d.mActifs) + c.pct * num(d.fActifs) + c.pct * num(d.ecart) }]}
              passifs={[{ l: "Capital", v: num(d.mCap) }, { l: "Réserves consolidées", v: num(d.mRes) + c.pct * c.deltaR }, { l: "Dettes (+ quote-part)", v: num(d.mDettes) + c.pct * num(d.fDettes) }]} />
          </div>
        </div>
      );
      default: return null;
    }
  };

  /* ===================== Vu UE4 — présentation type DSCG ===================== */
  const ue4Exclusif = () => {
    const p = num(d.pctMere), minor = 100 - p;
    const capG = num(d.fCap) * c.pct, capN = num(d.fCap) * (1 - c.pct);
    const resClotRetr = num(d.fResClot) + c.ecartNet;
    const resG = resClotRetr * c.pct, resN = resClotRetr * (1 - c.pct);
    const coutTitresJV = c.qpGroupe;
    const contribG = capG + resG - coutTitresJV;
    const partageNCI = capN + resN;
    const gwGroupe = c.gwPartial;
    const gwNci = c.full ? (num(d.jvNci) - c.qpNci) : 0;
    switch (step) {
      case 0: return (
        <UE4Cols title="Périmètre de consolidation (Dossier 1 — DSCG)"
          cols={["Société", "% contrôle", "Nature du contrôle", "Méthode", "% d'intérêt", "% NCI"]}
          rows={[{ label: "Filiale", vals: [`${d.pctMere} %`, "Contrôle exclusif", "Intégration globale", `${d.pctMere} %`, `${fmt(minor)} %`] }]}
          note="Au DSCG, le dossier conso s'ouvre toujours par ce tableau : pour chaque société, le % de contrôle (→ choix de la méthode) et le % d'intérêt (→ part économique). En contrôle exclusif sans chaîne, contrôle = intérêt." />
      );
      case 1: return (
        <div className="space-y-4">
          <UE4Cols title="Juste valeur des actifs identifiables et passifs repris (à la date d'acquisition)"
            cols={["Détermination de la juste valeur", "Montant"]}
            rows={[
              { label: "Capitaux propres à la date d'acquisition (capital + réserves)", vals: [num(d.fCap) + num(d.fResAcq)], calc: `capital filiale ${fmt(num(d.fCap))} + réserves à l'acquisition ${fmt(num(d.fResAcq))} = ${fmt(num(d.fCap) + num(d.fResAcq))}` },
              { label: "+ Plus-value latente (écart d'évaluation brut)", vals: [c.ecart], calc: "donnée d'entrée : écart d'évaluation brut (plus-value latente sur les actifs réévalués)" },
              { label: `− Impôt différé (${d.taux} %)`, vals: [-c.DTL], calc: `écart brut ${fmt(c.ecart)} × taux ${d.taux} % = ${fmt(c.DTL)}` },
              { label: "= Juste valeur des actifs identifiables (actif net retraité)", vals: [c.X], bold: true, calc: `${fmt(num(d.fCap) + num(d.fResAcq))} + ${fmt(c.ecart)} − ${fmt(c.DTL)} = ${fmt(c.X)}` },
            ]}
            note="Présentation DSCG type « SAS CAMOMILLE / SA TULIPE » : on part des capitaux propres comptables, on ajoute les plus-values latentes nettes d'impôt différé. Avec un taux à 0 %, l'ID est nul — mets ~14 % pour voir l'effet." />
          <Journal n="UE4" title="Constatation de l'écart d'évaluation à la juste valeur"
            lines={[{ compte: "Actifs identifiables réévalués", debit: c.ecart }, { compte: "Impôt différé passif (IAS 12)", credit: c.DTL }, { compte: "Réserves filiale (plus-value nette)", credit: c.ecartNet }]}
            note="Écriture au journal de consolidation — bilan. La contrepartie de la plus-value nette est portée en réserves de la filiale (date d'acquisition)." />
        </div>
      );
      case 2: return (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4 items-center justify-between bg-white rounded-xl border border-slate-200 p-3"><MethodSwitch /><RefSwitch /></div>
          <UE4Cols title={`Calcul du goodwill — méthode ${c.full ? "complète" : "partielle"}`}
            cols={["", `Part propriétaires (${p} %)`, `Part. NCI (${fmt(minor)} %)`, "Total (100 %)"]}
            rows={[
              { label: "Coût des titres / valeur transférée", vals: [num(d.prix), c.full ? num(d.jvNci) : c.qpNci, num(d.prix) + (c.full ? num(d.jvNci) : c.qpNci)], calc: `groupe : coût payé ${fmt(num(d.prix))} (donnée) ; NCI : ${c.full ? `juste valeur des minoritaires ${fmt(num(d.jvNci))} (donnée)` : `quote-part d'actif net = ${fmt(c.X)} × ${fmt(minor)} % = ${fmt(c.qpNci)}`}` },
              { label: "Quote-part de juste valeur de la société", vals: [c.qpGroupe, c.qpNci, c.X], calc: `actif net ${fmt(c.X)} réparti : × ${p} % = ${fmt(c.qpGroupe)} (groupe) ; × ${fmt(minor)} % = ${fmt(c.qpNci)} (NCI)` },
              { label: "= Goodwill", vals: [gwGroupe, gwNci, c.full ? c.gwFull : c.gwPartial], bold: true, calc: `groupe : ${fmt(num(d.prix))} − ${fmt(c.qpGroupe)} = ${fmt(gwGroupe)}${c.full ? ` ; NCI : ${fmt(num(d.jvNci))} − ${fmt(c.qpNci)} = ${fmt(gwNci)}` : " ; NCI : aucun goodwill (méthode partielle)"}` },
            ]}
            note={c.full ? "Méthode complète (option IFRS) : les NCI sont à leur juste valeur, le goodwill inclut leur quote-part." : "Méthode partielle (usuelle Swiss GAAP / fréquente DSCG) : les NCI sont à la quote-part d'actif net, aucun goodwill sur les NCI."} />
          {c.gw >= 0 ? (
            <Journal n="UE4" title="Comptabilisation du goodwill"
              lines={[{ compte: "Goodwill", debit: c.full ? c.gwFull : c.gwPartial }, { compte: "Titres de participation", credit: gwGroupe }, ...(gwNci > 0 ? [{ compte: "Participation ne donnant pas le contrôle", credit: gwNci }] : [])]}
              note="Écriture au bilan. On isole d'abord la composante goodwill ; le reste des titres sera soldé dans l'écriture de partage des capitaux propres." />
          ) : (
            <Note type="warn"><strong>Goodwill négatif (badwill)</strong> : prix &lt; quote-part de JV acquise. En IFRS, après réexamen, l'écart est comptabilisé en <strong>produit</strong> (et non en goodwill).</Note>
          )}
        </div>
      );
      case 3: return (
        <div className="space-y-4">
          <UE4Cols title="Tableau de partage des capitaux propres de la filiale"
            cols={["", "TOTAL (100 %)", `Part propriétaires (${p} %)`, `Part. NCI (${fmt(minor)} %)`]}
            rows={[
              { label: "Capital", vals: [num(d.fCap), capG, capN], calc: `donnée : capital de la filiale ${fmt(num(d.fCap))}. Partage : × ${p} % = ${fmt(capG)} (groupe) ; × ${fmt(minor)} % = ${fmt(capN)} (NCI)` },
              { label: "Réserves retraitées à la clôture (réserves + écart net)", vals: [resClotRetr, resG, resN], calc: `réserves à la clôture ${fmt(num(d.fResClot))} (donnée) + écart d'évaluation net ${fmt(c.ecartNet)} = ${fmt(resClotRetr)}. L'écart net = écart brut ${fmt(c.ecart)} − impôt différé ${fmt(c.DTL)} (cf. étape Retraitements). Partage : × ${p} % = ${fmt(resG)} ; × ${fmt(minor)} % = ${fmt(resN)}` },
              { label: "− Coût des titres à la juste valeur (coût − goodwill groupe)", vals: [-coutTitresJV, -coutTitresJV, ""], calc: `coût d'acquisition ${fmt(num(d.prix))} − goodwill du groupe ${fmt(gwGroupe)} = ${fmt(coutTitresJV)} (= quote-part groupe de l'actif net ; le goodwill a déjà été isolé à l'étape Goodwill)` },
              { label: "= Contribution aux réserves consolidées (groupe)", vals: ["", contribG, ""], bold: true, calc: `capital groupe ${fmt(capG)} + réserves groupe ${fmt(resG)} − coût des titres ${fmt(coutTitresJV)} = ${fmt(contribG)}` },
              { label: "Part ne donnant pas le contrôle (NCI)", vals: ["", "", partageNCI], bold: true, calc: `capital NCI ${fmt(capN)} + réserves NCI ${fmt(resN)} = ${fmt(partageNCI)}` },
            ]}
            note={`Cœur de l'épreuve DSCG. Le goodwill (${fmt(gwGroupe)}) ayant déjà été isolé à l'étape précédente, on solde ici le reste des titres (${fmt(coutTitresJV)}). Réserves consolidées finales = réserves mère (${fmt(num(d.mRes))}) + contribution filiale (${fmt(contribG)}) − marge interne (${fmt(c.marge)}). Ici résultat et réserves sont regroupés ; au DSCG le résultat aurait sa propre ligne.`} />
          <Journal n="UE4" title="Partage des capitaux propres — écriture au bilan"
            lines={[
              { compte: "Capital social (filiale)", debit: num(d.fCap) },
              { compte: "Réserves filiale (retraitées)", debit: resClotRetr },
              { compte: "Titres de participation", credit: coutTitresJV },
              { compte: "Réserves consolidées (groupe)", credit: contribG },
              { compte: "Participation ne donnant pas le contrôle", credit: partageNCI },
            ]}
            note="Combinée à l'écriture de goodwill, les titres sont totalement soldés (coût d'acquisition d'origine)." />
        </div>
      );
      case 4: return (
        <div className="space-y-4">
          <UE4Cols title="Élimination de la marge interne sur stock"
            cols={["Vente descendante (mère → filiale)", "Montant"]}
            rows={[
              { label: "Marge interne non réalisée incluse dans le stock", vals: [c.marge], calc: "donnée : marge réalisée par la mère sur le stock encore détenu par la filiale" },
              { label: "Impôt différé", vals: ["—"], calc: "non modélisé dans cet outil (le taux d'impôt n'est pas appliqué à la marge)" },
              { label: "= Net éliminé des réserves/résultat", vals: [c.marge], bold: true, calc: `marge ${fmt(c.marge)} − impôt différé 0 = ${fmt(c.marge)}` },
            ]}
            note="Au DSCG, la marge interne est présentée nette d'impôt différé (cf. tableaux « à l'ouverture / variation / clôture » des annales). Cet outil omet volontairement l'ID sur la marge pour garder le bilan bouclé — c'est une piste d'extension assumée." />
          <Journal n="UE4" title="Élimination de la marge interne — écriture au bilan"
            lines={[{ compte: "Réserves consolidées / Résultat", debit: c.marge }, { compte: "Stocks", credit: c.marge }]}
            note="Le profit interne disparaît tant que le bien n'est pas revendu hors du groupe." />
          <Journal n="UE4" title="Élimination des comptes réciproques — écriture au bilan"
            lines={[{ compte: "Dettes fournisseurs (intragroupe)", debit: c.ic }, { compte: "Créances clients (intragroupe)", credit: c.ic }]}
            note="Au compte de gestion, on élimine aussi les ventes/achats réciproques (montant non saisi dans cet exemple) : Dr Ventes / Cr Achats." />
        </div>
      );
      case 5: return (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-3"><RefSwitch /></div>
          {opt.ref === "ifrs" ? (
            <>
              <Note type="info"><strong>IFRS</strong> : le goodwill ({fmt(c.gw)}) <strong>n'est pas amorti</strong> ; il fait l'objet d'un <strong>test de dépréciation annuel</strong> (IAS 36) au niveau de l'UGT, sans reprise possible.</Note>
              <Journal n="UE4" title="Dépréciation du goodwill (seulement si test négatif)"
                lines={[{ compte: "Perte de valeur (résultat)", debit: 0 }, { compte: "Goodwill", credit: 0 }]}
                note="Comptabilisée uniquement si la valeur recouvrable < valeur comptable." />
            </>
          ) : opt.gwTreat === "compense" ? (
            <>
              <Note type="warn"><strong>Swiss GAAP — compensation</strong> : le goodwill est imputé sur les fonds propres, n'apparaît pas à l'actif et n'est pas amorti. L'annexe doit indiquer l'effet théorique d'une activation.</Note>
              <Journal n="UE4" title="Compensation du goodwill avec les fonds propres"
                lines={[{ compte: "Réserves consolidées", debit: c.gw }, { compte: "Goodwill (jamais inscrit à l'actif)", credit: c.gw }]} />
            </>
          ) : (
            <>
              <UE4Cols title={`Amortissement du goodwill (${opt.amort} ans) — année 1`}
                cols={["", "À l'ouverture", "Variation (dotation)", "À la clôture"]}
                rows={[
                  { label: "Goodwill (valeur brute)", vals: [c.gw, "", c.gw], calc: `montant calculé à l'étape Goodwill = ${fmt(c.gw)}` },
                  { label: "Amortissement cumulé", vals: [0, c.amortAnnual, c.amortAnnual], calc: `dotation = goodwill ${fmt(c.gw)} ÷ ${opt.amort} ans = ${fmt(c.amortAnnual)}` },
                  { label: "= Valeur nette comptable", vals: [c.gw, -c.amortAnnual, c.gw - c.amortAnnual], bold: true, calc: `${fmt(c.gw)} − ${fmt(c.amortAnnual)} = ${fmt(c.gw - c.amortAnnual)}` },
                ]}
                note={`Présentation DSCG « à l'ouverture / variation / clôture ». Goodwill ${fmt(c.gw)} ÷ ${opt.amort} ans = ${fmt(c.amortAnnual)} de dotation annuelle.`} />
              <Journal n="UE4" title="Dotation annuelle aux amortissements du goodwill"
                lines={[{ compte: "Charge d'amortissement (résultat)", debit: c.amortAnnual }, { compte: "Goodwill (amort. cumulés)", credit: c.amortAnnual }]} />
            </>
          )}
        </div>
      );
      case 6: return (
        <div className="space-y-4">
          <UE4Cols title="Détermination des réserves consolidées (part du groupe)"
            cols={["", "Montant"]}
            rows={[
              { label: "Réserves de la société mère", vals: [num(d.mRes)], calc: "donnée : réserves propres de la mère" },
              { label: "+ Contribution de la filiale (part groupe)", vals: [contribG], calc: `= ${p} % × résultats post-acquisition ${fmt(c.deltaR)} = ${fmt(contribG)} (résultats post-acq = réserves clôture ${fmt(num(d.fResClot))} − réserves acquisition ${fmt(num(d.fResAcq))})` },
              { label: "− Élimination de la marge interne", vals: [-c.marge], calc: "marge interne éliminée (cf. étape Éliminations)" },
              ...(c.compense ? [{ label: "− Goodwill compensé avec les fonds propres", vals: [-c.gw], calc: `goodwill ${fmt(c.gw)} imputé directement sur les fonds propres` }] : []),
              ...(c.gw < 0 ? [{ label: "+ Produit de badwill logé en réserves", vals: [-c.gw], calc: `goodwill négatif ${fmt(c.gw)} comptabilisé en produit` }] : []),
              { label: "= Réserves consolidées (groupe, résultat inclus)", vals: [c.resConsoFinal], bold: true, calc: `${fmt(num(d.mRes))} + ${fmt(contribG)} − ${fmt(c.marge)}${(c.compense || c.gw < 0) ? ` ${c.gw >= 0 ? "−" : "+"} ${fmt(Math.abs(c.gw))}` : ""} = ${fmt(c.resConsoFinal)}` },
            ]}
            note={`Au DSCG, on conclut par la réconciliation des réserves et du résultat consolidés (et non par un bilan complet). Capital consolidé = capital de la mère seule (${fmt(num(d.mCap))}) ; NCI total = ${fmt(c.nci)} ; goodwill à l'actif = ${fmt(c.gwActif)}.`} />
          <Note type="tip">Bascule sur « Vue guidée » pour voir le <strong>bilan consolidé chiffré complet</strong> qui boucle à {fmt(c.totActif)}.</Note>
        </div>
      );
      default: return null;
    }
  };

  const ue4Notable = () => {
    const p = num(d.pctMere), minor = 100 - p;
    const qpCP = c.pct * (num(d.fCap) + num(d.fResClot) + c.ecartNet);
    switch (step) {
      case 0: return (
        <UE4Cols title="Périmètre de consolidation (Dossier 1 — DSCG)"
          cols={["Société", "% contrôle", "Nature du contrôle", "Méthode", "% d'intérêt", "% NCI"]}
          rows={[{ label: "Entité associée", vals: [`${d.pctMere} %`, "Influence notable", "Mise en équivalence", `${d.pctMere} %`, `${fmt(minor)} %`] }]}
          note="Présentation DSCG type « SAS THYM ». Influence notable présumée dès 20 % (ou présence au conseil) → mise en équivalence." />
      );
      case 1: return (
        <UE4Cols title="Décomposition de la valeur des titres (goodwill inclus)"
          cols={["", "Montant"]}
          rows={[
            { label: "Coût d'acquisition des titres", vals: [c.prix], calc: "donnée : prix payé pour la participation" },
            { label: `− Quote-part d'actif net acquise (${p} %)`, vals: [-c.qpGroupe], calc: `actif net à l'acquisition ${fmt(c.X)} × ${p} % = ${fmt(c.qpGroupe)} (actif net = capital ${fmt(num(d.fCap))} + réserves acq. ${fmt(num(d.fResAcq))} + écart net ${fmt(c.ecartNet)})` },
            { label: "= Goodwill inclus dans la valeur des titres", vals: [c.gwEmbeddedME], bold: true, calc: `${fmt(c.prix)} − ${fmt(c.qpGroupe)} = ${fmt(c.gwEmbeddedME)}` },
          ]}
          note="En mise en équivalence, le goodwill n'est jamais isolé au bilan : il reste fondu dans la valeur comptable des titres (non amorti en IFRS)." />
      );
      case 2: return (
        <div className="space-y-4">
          <UE4Cols title="Valeur d'équivalence à la clôture"
            cols={["", "Montant"]}
            rows={[
              { label: `Quote-part des capitaux propres retraités à la clôture (${p} %)`, vals: [qpCP], calc: `${p} % × (capital ${fmt(num(d.fCap))} + réserves clôture ${fmt(num(d.fResClot))} + écart net ${fmt(c.ecartNet)}) = ${p} % × ${fmt(num(d.fCap) + num(d.fResClot) + c.ecartNet)} = ${fmt(qpCP)}` },
              { label: "+ Goodwill inclus dans les titres", vals: [c.gwEmbeddedME], calc: `cf. tableau précédent : coût ${fmt(c.prix)} − quote-part d'actif net à l'acquisition ${fmt(c.qpGroupe)} = ${fmt(c.gwEmbeddedME)}` },
              { label: "= Valeur comptable des titres mis en équivalence", vals: [c.valME], bold: true, calc: `${fmt(qpCP)} + ${fmt(c.gwEmbeddedME)} = ${fmt(c.valME)}` },
            ]}
            note="Méthode DSCG (cf. SAS THYM) : valeur d'équivalence = quote-part des capitaux propres à la clôture, goodwill compris." />
          <UE4Cols title="Vérification par l'évolution depuis l'acquisition"
            cols={["", "Montant"]}
            rows={[
              { label: "Valeur initiale (coût d'acquisition)", vals: [c.prix], calc: "donnée : prix payé" },
              { label: `+ Quote-part de résultat post-acquisition (${p} % × ${fmt(c.deltaR)})`, vals: [c.pct * c.deltaR], calc: `résultats post-acq = réserves clôture ${fmt(num(d.fResClot))} − réserves acq. ${fmt(num(d.fResAcq))} = ${fmt(c.deltaR)} ; × ${p} % = ${fmt(c.pct * c.deltaR)}` },
              { label: "= Valeur d'équivalence", vals: [c.valME], bold: true, calc: `${fmt(c.prix)} + ${fmt(c.pct * c.deltaR)} = ${fmt(c.valME)} (identique au tableau ci-dessus)` },
            ]} />
          <Journal n="UE4" title="Mise en équivalence — écriture au bilan"
            lines={[{ compte: "Titres mis en équivalence", debit: c.valME }, { compte: "Titres de participation", credit: c.prix }, { compte: "Réserves consolidées (groupe)", credit: c.pct * c.deltaR }]}
            note="On remplace les titres au coût par leur valeur d'équivalence ; la quote-part de résultat accumulée alimente les réserves consolidées." />
        </div>
      );
      case 3: return (
        <div className="space-y-4">
          <UE4Cols title="Détermination des réserves consolidées (part du groupe)"
            cols={["", "Montant"]}
            rows={[
              { label: "Réserves de la société mère", vals: [num(d.mRes)], calc: "donnée : réserves propres de la mère" },
              { label: `+ Quote-part de résultat de l'associée (${p} % × ${fmt(c.deltaR)})`, vals: [c.pct * c.deltaR], calc: `${p} % × résultats post-acquisition ${fmt(c.deltaR)} = ${fmt(c.pct * c.deltaR)}` },
              { label: "= Réserves consolidées (groupe)", vals: [num(d.mRes) + c.pct * c.deltaR], bold: true, calc: `${fmt(num(d.mRes))} + ${fmt(c.pct * c.deltaR)} = ${fmt(num(d.mRes) + c.pct * c.deltaR)}` },
            ]} />
          <UE4Cols title="Présentation dans les comptes consolidés"
            cols={["Poste", "Montant"]}
            rows={[
              { label: "Bilan — Participations mises en équivalence", vals: [c.valME], calc: `= valeur d'équivalence calculée ci-dessus = ${fmt(c.valME)}` },
              { label: "Compte de résultat — Quote-part de résultat des entreprises associées", vals: [c.pct * c.deltaR], calc: `${p} % × ${fmt(c.deltaR)} = ${fmt(c.pct * c.deltaR)}` },
            ]}
            note="La MEE ne fait apparaître aucun actif/passif de l'associée : une seule ligne au bilan, une seule ligne au compte de résultat." />
        </div>
      );
      default: return null;
    }
  };

  const ue4Conjoint = () => {
    const p = num(d.pctMere), minor = 100 - p;
    const qpCP = c.pct * (num(d.fCap) + num(d.fResClot) + c.ecartNet);
    switch (step) {
      case 0: return (
        <UE4Cols title="Périmètre de consolidation (Dossier 1 — DSCG)"
          cols={["Société", "% contrôle", "Nature du contrôle", "Méthode (DSCG / IFRS)", "% d'intérêt", "% NCI"]}
          rows={[{ label: "Coentreprise", vals: [`${d.pctMere} %`, "Contrôle conjoint", "Mise en équivalence", `${d.pctMere} %`, "0 %"] }]}
          note="Au DSCG (référentiel IFRS/PCG), une coentreprise (droits sur l'actif net) est mise en équivalence — cf. SA CREX (2022), FIGUIER (2023). L'intégration proportionnelle n'existe pas en IFRS." />
      );
      case 1: return (
        <div className="space-y-4">
          <Note type="tip">Angle DSCG : la coentreprise est traitée par <strong>mise en équivalence</strong>. L'intégration proportionnelle ci-dessous est <strong>spécifique à Swiss GAAP</strong> et n'est pas au programme du DSCG.</Note>
          <UE4Cols title="Décomposition de la valeur des titres (mise en équivalence — IFRS/DSCG)"
            cols={["", "Montant"]}
            rows={[
              { label: "Coût d'acquisition des titres", vals: [c.prix], calc: "donnée : prix payé pour la quote-part" },
              { label: `− Quote-part d'actif net acquise (${p} %)`, vals: [-c.qpGroupe], calc: `actif net à l'acquisition ${fmt(c.X)} × ${p} % = ${fmt(c.qpGroupe)}` },
              { label: "= Goodwill inclus dans les titres", vals: [c.gwEmbeddedME], bold: true, calc: `${fmt(c.prix)} − ${fmt(c.qpGroupe)} = ${fmt(c.gwEmbeddedME)}` },
            ]} />
        </div>
      );
      case 2: return (
        <div className="space-y-4">
          <UE4Cols title="Valeur d'équivalence (angle DSCG / IFRS)"
            cols={["", "Montant"]}
            rows={[
              { label: `Quote-part des capitaux propres retraités (${p} %)`, vals: [qpCP], calc: `${p} % × (capital ${fmt(num(d.fCap))} + réserves clôture ${fmt(num(d.fResClot))} + écart net ${fmt(c.ecartNet)}) = ${fmt(qpCP)}` },
              { label: "+ Goodwill inclus", vals: [c.gwEmbeddedME], calc: `coût ${fmt(c.prix)} − quote-part d'actif net à l'acquisition ${fmt(c.qpGroupe)} = ${fmt(c.gwEmbeddedME)}` },
              { label: "= Valeur d'équivalence à la clôture", vals: [c.valME], bold: true, calc: `${fmt(qpCP)} + ${fmt(c.gwEmbeddedME)} = ${fmt(c.valME)}` },
            ]}
            note="Ce que retiendrait une copie DSCG : la coentreprise est mise en équivalence, exactement comme une entité associée." />
          <UE4Cols title="Intégration proportionnelle (angle Swiss GAAP — hors DSCG)"
            cols={["", "100 %", `Quote-part (${p} %)`]}
            rows={[
              { label: "Actifs", vals: [num(d.fActifs), c.pct * num(d.fActifs)], calc: `${fmt(num(d.fActifs))} × ${p} % = ${fmt(c.pct * num(d.fActifs))}` },
              { label: "Écart d'évaluation", vals: [c.ecart, c.pct * c.ecart], calc: `${fmt(c.ecart)} × ${p} % = ${fmt(c.pct * c.ecart)}` },
              { label: "Dettes", vals: [num(d.fDettes), c.pct * num(d.fDettes)], calc: `${fmt(num(d.fDettes))} × ${p} % = ${fmt(c.pct * num(d.fDettes))}` },
              { label: "Goodwill", vals: ["—", c.gwEmbeddedME], calc: `coût ${fmt(c.prix)} − quote-part d'actif net ${fmt(c.qpGroupe)} = ${fmt(c.gwEmbeddedME)}` },
            ]}
            note="Reprise de la seule quote-part de chaque poste, sans intérêts minoritaires. Autorisée en Swiss GAAP RPC 30, interdite en IFRS." />
        </div>
      );
      default: return null;
    }
  };

  const ue4View = () => path === "exclusif" ? ue4Exclusif() : path === "notable" ? ue4Notable() : ue4Conjoint();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-gradient-to-r from-slate-900 to-indigo-900 text-white">
        <div className="max-w-5xl mx-auto px-4 py-3 sm:py-5 flex items-center gap-3">
          <Layers size={26} className="text-indigo-300 shrink-0" />
          <div className="flex-1"><h1 className="text-lg font-bold">La consolidation, de A à Z</h1><p className="hidden sm:block text-xs text-indigo-200">Apprendre · voir faire · calculer · s'évaluer — IFRS et Swiss GAAP RPC 30</p></div>
        </div>
      </header>

      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-2 flex gap-1 overflow-x-auto">
          {CONSO_SPACES.map((sp) => {
            const on = consoSpaceOf(section).id === sp.id;
            return (
              <button key={sp.id} onClick={() => setSection(sp.id === consoSpaceOf(section).id ? section : (spaceLast[sp.id] || sp.pages[0]))}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2.5 sm:py-3 text-[13px] sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${on ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
                <span>{sp.ic}</span>{sp.t}
              </button>
            );
          })}
        </div>
        {consoSpaceOf(section).pages.length > 1 && (
          <div className="border-t border-slate-100 bg-slate-50">
            <div className="max-w-5xl mx-auto px-3 py-2 flex gap-1.5 overflow-x-auto">
              {consoSpaceOf(section).pages.map((pid) => (
                <button key={pid} onClick={() => setSection(pid)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${section === pid ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-700"}`}>
                  {CONSO_PAGES[pid].t}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {section === "wizard" && path && (
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto">
            <button onClick={() => { setPath(null); setStep(0); }} className="text-xs text-slate-500 hover:text-indigo-600 shrink-0 mr-1">← Changer</button>
            {STEPS[path].map((s, i) => (
              <button key={i} onClick={() => setStep(i)} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${i === step ? "bg-indigo-600 text-white" : i < step ? "bg-indigo-50 text-indigo-600" : "bg-slate-100 text-slate-400"}`}>
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${i === step ? "bg-white text-indigo-600" : ""}`}>{i + 1}</span>{s}
              </button>
            ))}
          </div>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-4 py-6">
        {section !== "overview" && CONSO_PAGES[section] && (
          <div className="mb-5">
            <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
              <button onClick={() => setSection("overview")} className="hover:text-indigo-600">Consolidation</button><span>›</span><span>{consoSpaceOf(section).ic} {consoSpaceOf(section).t}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-800 mt-0.5">{CONSO_PAGES[section].t}</h2>
            {CONSO_PAGES[section].d && <p className="text-sm text-slate-500 mt-0.5">{CONSO_PAGES[section].d}</p>}
          </div>
        )}
        {section === "overview" && <Overview goWizard={(p) => { setSection("wizard"); if (p) { setPath(p); setStep(0); } }} onGo={setSection} lessons={LESSONS} onOpenLesson={consoGoLesson} last={lastPage} />}
        {section === "methode" && <Overview goWizard={(p) => { setSection("wizard"); if (p) { setPath(p); setStep(0); } }} />}
        {section === "cours" && <CoursTab />}
        {section === "ifrs" && <LessonHub pack={LESSONS.ifrs} domain="IFRS" accent="cyan" open={ifrsOpen} onOpen={setIfrsOpen} />}
        {section === "swissgaap" && <LessonHub pack={LESSONS.swissgaap} domain="Swiss GAAP" accent="rose" open={sgOpen} onOpen={setSgOpen} />}
        {section === "chain" && <ChainTab />}
        {section === "multi" && <MultiTab />}
        {section === "perimetrebuilder" && <PerimetreBuilder />}
        {section === "glossary" && <Glossary />}
        {section === "compare" && <Comparison />}
        {section === "process" && <Process8 />}
        {section === "goodwill" && <GoodwillQuick />}
        {section === "resultat" && <ResultatTab />}
        {section === "feuille" && <FeuilleTab d={d} c={c} />}
        {section === "conversion" && <ConversionTab />}
        {section === "perimetre" && <PerimetreTab />}
        {section === "impairment" && <ImpairmentTab />}
        {section === "casparticuliers" && <CasParticuliersTab />}
        {section === "quiz" && <QuizTab />}
        {section === "wizard" && (!path ? <Chooser onPick={(p) => { setPath(p); setStep(0); }} /> : (
          <>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex rounded-lg border border-slate-300 overflow-hidden text-sm">
                <button onClick={() => setUe4(false)} className={`flex items-center gap-1.5 px-3 py-1.5 ${!ue4 ? "bg-indigo-600 text-white" : "bg-white text-slate-600 hover:text-slate-800"}`}><Compass size={14} /> Vue guidée</button>
                <button onClick={() => setUe4(true)} className={`flex items-center gap-1.5 px-3 py-1.5 ${ue4 ? "bg-slate-800 text-white" : "bg-white text-slate-600 hover:text-slate-800"}`}><GraduationCap size={14} /> Vu UE4</button>
              </div>
              <span className="text-xs text-slate-400">{ue4 ? "Présentation type épreuve DSCG (tableaux & écritures)" : "Schémas, barres et explications pas à pas"}</span>
            </div>
            {ue4 ? ue4View() : (
              <div className="space-y-5">
                {STEP_NOTES[path] && STEP_NOTES[path][step] && <WhyCard why={STEP_NOTES[path][step].why} impact={STEP_NOTES[path][step].impact} />}
                {path === "exclusif" ? exclusif() : path === "notable" ? notable() : conjoint()}
                {STEP_NOTES[path] && STEP_NOTES[path][step] && <RefDiff rows={STEP_NOTES[path][step].diff} />}
              </div>
            )}
            <div className="flex items-center justify-between mt-6">
              <button disabled={step === 0} onClick={() => setStep(step - 1)} className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg ${step === 0 ? "text-slate-300" : "text-slate-600 hover:bg-white border border-slate-200"}`}><ArrowLeft size={16} /> Précédent</button>
              <button onClick={() => setD(PRESET)} className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-indigo-600"><RotateCcw size={13} /> Réinitialiser</button>
              {step < last ? (
                <button onClick={() => setStep(step + 1)} className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Suivant <ArrowRight size={16} /></button>
              ) : (
                <span className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-emerald-100 text-emerald-700 font-medium"><CheckCircle2 size={16} /> Terminé</span>
              )}
            </div>
          </>
        ))}
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-6 text-center text-xs text-slate-400">Outil pédagogique — vérifie toujours seuils et options avec la version en vigueur des normes IFRS / Swiss GAAP RPC.</footer>
    </div>
  );
}