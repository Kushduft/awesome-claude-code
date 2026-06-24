import Link from "next/link";

const features = [
  {
    icon: "📡",
    title: "Echtzeit-Deal-Tracking",
    desc: "Wir scannen tausende Shops rund um die Uhr und benachrichtigen dich sofort bei neuen Deals.",
  },
  {
    icon: "🎯",
    title: "Personalisierte Alerts",
    desc: "Stelle Preisalarme für deine Wunschprodukte ein – du wirst benachrichtigt, bevor andere es wissen.",
  },
  {
    icon: "📊",
    title: "Deal-Analyse",
    desc: "Sieh Preisverlauf, Rabatttiefen und Bewertungen auf einen Blick in deinem Dashboard.",
  },
  {
    icon: "🛡️",
    title: "Verifizierte Deals",
    desc: "Unser Team überprüft jeden Deal manuell – keine Fake-Angebote, keine versteckten Kosten.",
  },
  {
    icon: "🔗",
    title: "1-Klick Weiterleitung",
    desc: "Direkt zum Deal mit einem Klick – ohne Umwege, ohne Tracker, ohne Werbung.",
  },
  {
    icon: "📱",
    title: "Mobile-First",
    desc: "Optimiert für alle Geräte. Dein Deal-Radar immer dabei – egal ob Handy, Tablet oder Desktop.",
  },
];

const plans = [
  {
    name: "Free",
    price: "0",
    desc: "Perfekt zum Ausprobieren",
    features: [
      "Bis zu 5 Deal-Alerts",
      "Zugriff auf Top-100-Deals",
      "Täglicher Newsletter",
      "Community-Zugang",
    ],
    cta: "Kostenlos starten",
    href: "/register",
    highlight: false,
  },
  {
    name: "Pro",
    price: "9",
    desc: "Für echte Deal-Jäger",
    features: [
      "Unbegrenzte Deal-Alerts",
      "Alle Deals in Echtzeit",
      "Preisverlauf & Analytics",
      "Push-Benachrichtigungen",
      "Prioritäts-Support",
    ],
    cta: "14 Tage gratis testen",
    href: "/register",
    highlight: true,
  },
  {
    name: "Business",
    price: "29",
    desc: "Für Teams & Unternehmen",
    features: [
      "Alles aus Pro",
      "Bis zu 10 Team-Mitglieder",
      "API-Zugang",
      "White-Label-Option",
      "Dedizierter Account-Manager",
    ],
    cta: "Kontakt aufnehmen",
    href: "/register",
    highlight: false,
  },
];

const stats = [
  { value: "2.4M+", label: "Aktive Nutzer" },
  { value: "50.000+", label: "Deals pro Monat" },
  { value: "Ø 34%", label: "Durchschnittlicher Rabatt" },
  { value: "€ 12M+", label: "Ersparnis pro Monat" },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            <span className="font-bold text-xl text-slate-900">
              Deal<span className="text-orange-500">Radar</span>24
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#features"
              className="text-slate-600 hover:text-orange-500 transition-colors text-sm font-medium"
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="text-slate-600 hover:text-orange-500 transition-colors text-sm font-medium"
            >
              Preise
            </Link>
            <Link
              href="/login"
              className="text-slate-600 hover:text-orange-500 transition-colors text-sm font-medium"
            >
              Anmelden
            </Link>
            <Link
              href="/register"
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Kostenlos starten
            </Link>
          </div>
          <Link
            href="/register"
            className="md:hidden bg-orange-500 text-white text-sm px-3 py-1.5 rounded-lg"
          >
            Starten
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-72 h-72 bg-orange-400 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-600 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 text-center">
            <span className="inline-block bg-orange-500/20 text-orange-300 text-xs font-semibold px-3 py-1 rounded-full mb-6 border border-orange-500/30">
              🚀 Neu: KI-gestützte Deal-Erkennung
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
              Finde die besten Deals
              <br />
              <span className="text-orange-400">in Echtzeit.</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Deal-Radar-24 scannt über 10.000 Online-Shops rund um die Uhr und
              liefert dir die heißesten Angebote direkt ins Dashboard – bevor
              andere davon wissen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105 shadow-lg shadow-orange-500/30"
              >
                Jetzt kostenlos starten →
              </Link>
              <Link
                href="/login"
                className="border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors hover:bg-white/10"
              >
                Demo ansehen
              </Link>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <section className="bg-slate-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-3xl md:text-4xl font-extrabold text-orange-400">
                    {s.value}
                  </div>
                  <div className="text-slate-400 text-sm mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Alles, was du für Top-Deals brauchst
              </h2>
              <p className="text-slate-500 mt-4 max-w-xl mx-auto">
                Deal-Radar-24 bietet dir professionelle Tools, um keine
                Ersparnis mehr zu verpassen.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="p-6 rounded-2xl border border-slate-100 hover:border-orange-200 hover:shadow-lg transition-all group"
                >
                  <span className="text-3xl mb-4 block">{f.icon}</span>
                  <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Transparente Preise
              </h2>
              <p className="text-slate-500 mt-4">
                Starte kostenlos – upgrade, wenn du bereit bist.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-2xl p-8 flex flex-col ${
                    plan.highlight
                      ? "bg-orange-500 text-white shadow-2xl shadow-orange-500/30 scale-105"
                      : "bg-white border border-slate-200"
                  }`}
                >
                  <div className="mb-6">
                    <h3
                      className={`font-bold text-xl ${plan.highlight ? "text-white" : "text-slate-900"}`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`text-sm mt-1 ${plan.highlight ? "text-orange-100" : "text-slate-500"}`}
                    >
                      {plan.desc}
                    </p>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span
                        className={`text-4xl font-extrabold ${plan.highlight ? "text-white" : "text-slate-900"}`}
                      >
                        €{plan.price}
                      </span>
                      {plan.price !== "0" && (
                        <span
                          className={`text-sm ${plan.highlight ? "text-orange-100" : "text-slate-400"}`}
                        >
                          /Monat
                        </span>
                      )}
                    </div>
                  </div>
                  <ul className="flex-1 space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-center gap-2 text-sm ${plan.highlight ? "text-orange-50" : "text-slate-600"}`}
                      >
                        <span
                          className={
                            plan.highlight ? "text-white" : "text-orange-500"
                          }
                        >
                          ✓
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={plan.href}
                    className={`text-center py-3 px-6 rounded-xl font-semibold transition-all ${
                      plan.highlight
                        ? "bg-white text-orange-500 hover:bg-orange-50"
                        : "bg-orange-500 text-white hover:bg-orange-600"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-24 bg-orange-500">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Bereit, beim nächsten Deal zu sparen?
            </h2>
            <p className="text-orange-100 text-lg mb-8">
              Schließe dich über 2,4 Millionen Deal-Jägern an und starte
              kostenlos.
            </p>
            <Link
              href="/register"
              className="inline-block bg-white text-orange-600 font-bold px-10 py-4 rounded-xl text-lg hover:bg-orange-50 transition-colors shadow-lg"
            >
              Jetzt kostenlos starten →
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">🎯</span>
                <span className="font-bold text-white">
                  Deal<span className="text-orange-400">Radar</span>24
                </span>
              </div>
              <p className="text-sm">Die smarteste Art, Deals zu finden.</p>
            </div>
            {[
              {
                title: "Produkt",
                links: ["Features", "Preise", "Changelog", "Roadmap"],
              },
              {
                title: "Unternehmen",
                links: ["Über uns", "Blog", "Karriere", "Presse"],
              },
              {
                title: "Rechtliches",
                links: ["Datenschutz", "Impressum", "AGB", "Cookies"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold text-white mb-3 text-sm">
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#"
                        className="text-sm hover:text-orange-400 transition-colors"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-xs">
            © 2026 Deal-Radar-24.de – Alle Rechte vorbehalten.
          </div>
        </div>
      </footer>
    </div>
  );
}
