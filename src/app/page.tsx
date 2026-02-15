"use client";

import { useState } from "react";

/* ─── ICONS (inline SVG) ─── */
const IconBot = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
);
const IconZap = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>
);
const IconCog = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
);
const IconUsers = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);
const IconCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00b4ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
);
const IconChevron = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);
const IconArrowDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto" style={{ animation: "bounce-down 2s infinite" }}><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
);

/* ─── DATA ─── */

const services = [
  {
    icon: <IconBot />,
    title: "Chatbot AI",
    desc: "Inteligentny asystent na Twojej stronie, kt\u00f3ry odpowiada na pytania klient\u00f3w 24/7. Obs\u0142uguje 80% zapyta\u0144 bez Twojego udzia\u0142u.",
  },
  {
    icon: <IconZap />,
    title: "Automatyczne wyceny",
    desc: "Klient dostaje wycen\u0119 w 30 sekund zamiast czeka\u0107 na maila. Jak m\u00f3j AI Pricer \u2014 sprawdzony w boju.",
  },
  {
    icon: <IconCog />,
    title: "Integracje system\u00f3w",
    desc: "\u0141\u0105cz\u0119 Twoj\u0105 stron\u0119 z CRM, kalendarzem, mailingiem, p\u0142atno\u015bciami. Dane p\u0142yn\u0105 automatycznie, bez r\u0119cznego przepisywania.",
  },
  {
    icon: <IconUsers />,
    title: "Automatyzacja obs\u0142ugi",
    desc: "Rezerwacje wizyt, potwierdzenia, przypomnienia, follow-upy \u2014 wszystko dzieje si\u0119 samo. Ty zajmujesz si\u0119 biznesem.",
  },
];

const steps = [
  {
    num: "01",
    title: "Analiza proces\u00f3w",
    desc: "Przegl\u0105dam Twoje codzienne zadania i znajduj\u0119 te, kt\u00f3re zjadaj\u0105 czas. Bezp\u0142atna konsultacja 30 min.",
  },
  {
    num: "02",
    title: "Projekt automatyzacji",
    desc: "Projektuj\u0119 rozwi\u0105zanie dopasowane do Twojej firmy. Dostajesz prototyp do przetestowania przed wdro\u017ceniem.",
  },
  {
    num: "03",
    title: "Wdro\u017cenie i spok\u00f3j",
    desc: "Implementuj\u0119, testuj\u0119, uruchamiam. Potem monitoruj\u0119 i optymalizuj\u0119. Ty widzisz wyniki, nie problemy.",
  },
];

const stats = [
  { value: "12h", label: "tygodniowo zaoszcz\u0119dzone", sub: "Szko\u0142a korepetycji online" },
  { value: "80%", label: "zapyta\u0144 obs\u0142uguje bot", sub: "Gabinet stomatologiczny" },
  { value: "3x", label: "wi\u0119cej wycen dziennie", sub: "Firma remontowa" },
  { value: "30s", label: "czas wyceny projektu", sub: "AI Pricer \u2014 WeblyStudio" },
];

const pricing = [
  {
    name: "Chatbot AI",
    price: "od 2 000 z\u0142",
    features: [
      "Chatbot na stronie www",
      "Trening na Twoich danych",
      "Integracja z Messengerem",
      "Panel zarz\u0105dzania",
      "30 dni wsparcia",
    ],
  },
  {
    name: "Automatyzacja Pro",
    price: "od 4 000 z\u0142",
    popular: true,
    features: [
      "Chatbot AI",
      "Automatyczne wyceny",
      "Integracja CRM / kalendarz",
      "Automatyczne follow-upy",
      "90 dni wsparcia",
    ],
  },
  {
    name: "Full System",
    price: "od 8 000 z\u0142",
    features: [
      "Wszystko z Pro",
      "Dedykowane integracje API",
      "Dashboard z analityk\u0105",
      "Automatyzacja wielokana\u0142owa",
      "6 miesi\u0119cy wsparcia",
    ],
  },
];

const faqs = [
  {
    q: "Ile trwa wdro\u017cenie automatyzacji?",
    a: "Prosty chatbot \u2014 3-5 dni. Pe\u0142na automatyzacja z integracjami \u2014 2-4 tygodnie. Zawsze dostajesz timeline przed startem.",
  },
  {
    q: "Czy to b\u0119dzie dzia\u0142a\u0107 z moj\u0105 stron\u0105?",
    a: "Tak. Integruj\u0119 si\u0119 z ka\u017cd\u0105 stron\u0105 \u2014 WordPress, Shopify, custom. Chatbot to snippet kodu, kt\u00f3ry wklejasz w 2 minuty.",
  },
  {
    q: "Co je\u015bli co\u015b si\u0119 zepsuje?",
    a: "Masz wsparcie w pakiecie. Monitoruj\u0119 dzia\u0142anie automatyzacji i reaguj\u0119 zanim zauwa\u017cysz problem. Background z cyberbezpiecze\u0144stwa to moja gwarancja.",
  },
  {
    q: "Czy mog\u0119 najpierw przetestowa\u0107?",
    a: "Tak. Dostajesz prototyp do przetestowania zanim zap\u0142acisz za wdro\u017cenie. Bez ryzyka.",
  },
  {
    q: "Ile zaoszcz\u0119dz\u0119?",
    a: "\u015arednio 10-20 godzin tygodniowo na powtarzalnych zadaniach. Przy stawce 100 z\u0142/h to 4 000-8 000 z\u0142 miesi\u0119cznie \u2014 automatyzacja zwraca si\u0119 w pierwszym miesi\u0105cu.",
  },
];

/* ─── FAQ ITEM ─── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass rounded-2xl overflow-hidden transition-all duration-300">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
      >
        <span className="font-[family-name:var(--font-display)] font-semibold text-lg pr-4">
          {q}
        </span>
        <span className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          <IconChevron />
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-60 pb-6" : "max-h-0"}`}>
        <p className="px-6 text-[#a0a0b8] leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

/* ─── PAGE ─── */
export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="relative z-10">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-[family-name:var(--font-display)] font-bold text-xl tracking-tight">
            Webly<span className="text-[var(--accent)]">Studio</span>
          </span>
          <a href="#kontakt" className="px-5 py-2 rounded-full bg-[var(--accent)] text-[#050510] font-semibold text-sm hover:brightness-110 transition-all">
            Darmowa konsultacja
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-[var(--accent)] top-1/4 -left-40" />
        <div className="orb w-[400px] h-[400px] bg-[var(--accent-2)] bottom-1/4 -right-32" style={{ animationDelay: "3s" }} />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="reveal">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-[var(--accent)] font-medium mb-8 tracking-wide">
              AUTOMATYZACJA AI DLA FIRM
            </span>
          </div>

          <h1 className="reveal reveal-delay-1 font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight mb-8">
            Przesta\u0144 traci\u0107 czas.<br />
            <span className="gradient-text">Automatyzuj.</span>
          </h1>

          <p className="reveal reveal-delay-2 text-lg sm:text-xl text-[#a0a0b8] max-w-2xl mx-auto mb-12 leading-relaxed">
            Buduj\u0119 chatboty AI, automatyczne wyceny i integracje, kt\u00f3re oszcz\u0119dzaj\u0105 firmom{" "}
            <span className="text-white font-semibold">10-20 godzin tygodniowo</span>.
            Ty zajmujesz si\u0119 biznesem — reszta dzieje si\u0119 sama.
          </p>

          <div className="reveal reveal-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#kontakt" className="relative px-8 py-4 rounded-full bg-[var(--accent)] text-[#050510] font-bold text-lg hover:scale-105 transition-transform pulse-ring">
              Bezp\u0142atna konsultacja
            </a>
            <a href="#uslugi" className="px-8 py-4 rounded-full glass text-white font-semibold text-lg hover:bg-white/10 transition-colors">
              Co automatyzuj\u0119?
            </a>
          </div>

          <div className="reveal reveal-delay-4 mt-20 text-[#555]">
            <IconArrowDown />
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24 sm:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold mb-8">
            Brzmi znajomo?
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 mt-12">
            {[
              "Odpowiadasz na te same pytania klient\u00f3w po raz setny",
              "R\u0119cznie wysy\u0142asz wyceny, a klient i tak idzie do konkurencji",
              "Przepisujesz dane z maila do Excela, z Excela do CRM",
              "Tw\u00f3j zesp\u00f3\u0142 tonie w powtarzalnych zadaniach zamiast zarabia\u0107",
            ].map((problem, i) => (
              <div key={i} className="glass rounded-2xl p-6 text-left hover:border-[var(--accent)]/30 transition-colors duration-300">
                <span className="text-3xl mb-3 block">{["\ud83d\ude24", "\u23f3", "\ud83d\udd04", "\ud83d\ude35"][i]}</span>
                <p className="text-[#c0c0d0] leading-relaxed">{problem}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-xl text-[#a0a0b8]">
            To nie musi tak wygl\u0105da\u0107.{" "}
            <span className="text-white font-semibold">Automatyzacja rozwi\u0105zuje ka\u017cdy z tych problem\u00f3w.</span>
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section id="uslugi" className="py-24 sm:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[var(--accent)] font-medium text-sm tracking-widest uppercase">Us\u0142ugi</span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold mt-4">Co automatyzuj\u0119</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <div key={i} className="glass rounded-3xl p-8 group hover:border-[var(--accent)]/30 transition-all duration-500 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)] mb-6 group-hover:scale-110 transition-transform">
                  {s.icon}
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-[#a0a0b8] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 sm:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[var(--accent)] font-medium text-sm tracking-widest uppercase">Proces</span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold mt-4">3 kroki do automatyzacji</h2>
          </div>
          <div className="space-y-8">
            {steps.map((step, i) => (
              <div key={i} className="glass rounded-3xl p-8 flex gap-6 items-start">
                <span className="font-[family-name:var(--font-display)] text-5xl font-extrabold gradient-text shrink-0">{step.num}</span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-[#a0a0b8] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-24 sm:py-32 px-6 relative overflow-hidden">
        <div className="orb w-[600px] h-[600px] bg-[var(--accent-2)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[var(--accent)] font-medium text-sm tracking-widest uppercase">Wyniki</span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold mt-4">Liczby m\u00f3wi\u0105 same za siebie</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="glass rounded-3xl p-6 text-center glow hover:scale-105 transition-transform">
                <div className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-extrabold gradient-text mb-2">{s.value}</div>
                <p className="text-white font-medium mb-1">{s.label}</p>
                <p className="text-[#666] text-sm">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="cennik" className="py-24 sm:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[var(--accent)] font-medium text-sm tracking-widest uppercase">Cennik</span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold mt-4">Przejrzyste ceny</h2>
            <p className="text-[#a0a0b8] mt-4 max-w-lg mx-auto">Ka\u017cdy projekt jest inny — ceny orientacyjne. Dok\u0142adn\u0105 wycen\u0119 dostajesz po bezp\u0142atnej konsultacji.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((plan, i) => (
              <div key={i} className={`glass rounded-3xl p-8 flex flex-col relative ${plan.popular ? "border-[var(--accent)]/40 glow scale-[1.02]" : ""}`}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[var(--accent)] text-[#050510] text-xs font-bold uppercase tracking-wider">
                    Najpopularniejszy
                  </span>
                )}
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold mb-2">{plan.name}</h3>
                <div className="font-[family-name:var(--font-display)] text-3xl font-extrabold mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-[#c0c0d0]">
                      <IconCheck />{f}
                    </li>
                  ))}
                </ul>
                <a href="#kontakt" className={`block text-center py-3 rounded-full font-semibold transition-all hover:scale-105 ${plan.popular ? "bg-[var(--accent)] text-[#050510]" : "glass text-white hover:bg-white/10"}`}>
                  Wyce\u0144 projekt
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 sm:py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[var(--accent)] font-medium text-sm tracking-widest uppercase">FAQ</span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold mt-4">Pytania i odpowiedzi</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className="py-24 sm:py-32 px-6 relative overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-[var(--accent)] -bottom-40 -left-40 opacity-20" />
        <div className="orb w-[400px] h-[400px] bg-[var(--accent-2)] -top-20 -right-40 opacity-20" />
        <div className="relative max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Gotowy na <span className="gradient-text">automatyzacj\u0119?</span>
            </h2>
            <p className="text-[#a0a0b8] text-lg">Bezp\u0142atna konsultacja 30 minut. Bez zobowi\u0105za\u0144. Powiem Ci co mog\u0119 zautomatyzowa\u0107 w Twojej firmie.</p>
          </div>
          {submitted ? (
            <div className="glass rounded-3xl p-12 text-center glow">
              <div className="text-5xl mb-4">&#10003;</div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-2">Dzi\u0119ki! Odezw\u0119 si\u0119 w 24h.</h3>
              <p className="text-[#a0a0b8]">Sprawd\u017a skrzynk\u0119 — wy\u015bl\u0119 potwierdzenie mailem.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 sm:p-10 space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#a0a0b8] mb-2">Imi\u0119</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#555] focus:border-[var(--accent)] focus:outline-none transition-colors" placeholder="Jan" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#a0a0b8] mb-2">Email</label>
                <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#555] focus:border-[var(--accent)] focus:outline-none transition-colors" placeholder="jan@firma.pl" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#a0a0b8] mb-2">Opisz sw\u00f3j problem</label>
                <textarea required rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#555] focus:border-[var(--accent)] focus:outline-none transition-colors resize-none"
                  placeholder="Np. Chc\u0119 chatbota na stron\u0119, kt\u00f3ry odpowiada na pytania klient\u00f3w..." />
              </div>
              <button type="submit" className="w-full py-4 rounded-full bg-[var(--accent)] text-[#050510] font-bold text-lg hover:brightness-110 hover:scale-[1.02] transition-all cursor-pointer">
                Um\u00f3w bezp\u0142atn\u0105 konsultacj\u0119
              </button>
              <p className="text-center text-[#555] text-sm">Odpowiadam w ci\u0105gu 24 godzin. Bez spamu, obiecuj\u0119.</p>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[#555] text-sm">
          <span>&copy; 2026 <span className="font-[family-name:var(--font-display)] font-bold text-white/60">WeblyStudio</span></span>
          <span>B\u0142a\u017cej Su\u0142tanowski — automatyzacja AI dla firm</span>
        </div>
      </footer>
    </main>
  );
}
