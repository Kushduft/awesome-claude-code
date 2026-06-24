import Link from "next/link";

const navLinks = [
  { href: "/dashboard", label: "Übersicht", icon: "📊" },
  { href: "/deals", label: "Alle Deals", icon: "🏷️" },
  { href: "/deals/new", label: "Deal hinzufügen", icon: "➕" },
  { href: "/alerts", label: "Meine Alerts", icon: "🔔" },
  { href: "/analytics", label: "Analytics", icon: "📈" },
  { href: "/settings", label: "Einstellungen", icon: "⚙️" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex md:w-64 bg-slate-900 flex-col fixed inset-y-0">
        <div className="p-6 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl">🎯</span>
            <span className="font-bold text-lg text-white">
              Deal<span className="text-orange-400">Radar</span>24
            </span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors text-sm font-medium"
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm font-bold">
              M
            </div>
            <div>
              <p className="text-white text-sm font-medium">Max Muster</p>
              <p className="text-slate-400 text-xs">Pro Plan</p>
            </div>
          </div>
          <Link
            href="/"
            className="mt-2 flex items-center gap-2 px-3 py-2 text-slate-400 hover:text-white text-sm transition-colors"
          >
            <span>🚪</span> Abmelden
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 md:ml-64 flex flex-col">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">
              Deal-Radar-24 Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-400 hover:text-slate-600">
              <span>🔔</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm font-bold">
              M
            </div>
          </div>
        </header>

        {/* Mobile nav */}
        <nav className="md:hidden bg-white border-b border-slate-200 px-4 py-2 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-slate-500 hover:text-orange-600 hover:bg-orange-50 text-xs font-medium whitespace-nowrap"
              >
                {link.icon} {link.label}
              </Link>
            ))}
          </div>
        </nav>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
