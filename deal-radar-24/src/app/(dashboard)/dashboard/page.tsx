import Link from "next/link";
import { MOCK_DEALS, getStats } from "@/lib/deals";

export default function DashboardPage() {
  const stats = getStats();
  const recentDeals = MOCK_DEALS.slice(0, 4);

  const statCards = [
    {
      label: "Aktive Deals",
      value: stats.activeDeals,
      icon: "🏷️",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Deals gesamt",
      value: stats.totalDeals,
      icon: "📦",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Ø Rabatt",
      value: `${stats.avgDiscount}%`,
      icon: "📉",
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Gesamtersparnis",
      value: `€${stats.totalSavings.toLocaleString("de-DE")}`,
      icon: "💰",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Guten Morgen, Max 👋</h2>
        <p className="text-slate-500 mt-1">
          Hier ist dein Deal-Überblick für heute, {new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-slate-200 p-5"
          >
            <div
              className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${card.bg} text-xl mb-3`}
            >
              {card.icon}
            </div>
            <p className="text-2xl font-bold text-slate-900">{card.value}</p>
            <p className="text-slate-500 text-sm mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Recent deals */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Neueste Deals</h3>
          <Link
            href="/deals"
            className="text-orange-500 hover:text-orange-600 text-sm font-medium"
          >
            Alle anzeigen →
          </Link>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Deal
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">
                    Kategorie
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Rabatt
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">
                    Store
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentDeals.map((deal) => (
                  <tr key={deal.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-slate-900 text-sm">
                          {deal.title}
                        </p>
                        <p className="text-slate-400 text-xs mt-0.5">
                          €{deal.dealPrice}{" "}
                          <span className="line-through text-slate-300">
                            €{deal.originalPrice}
                          </span>
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className="text-sm text-slate-600">
                        {deal.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-orange-100 text-orange-700">
                        -{deal.discount}%
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="text-sm text-slate-600">{deal.store}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium ${
                          deal.isActive ? "text-green-600" : "text-slate-400"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${deal.isActive ? "bg-green-500" : "bg-slate-300"}`}
                        />
                        {deal.isActive ? "Aktiv" : "Abgelaufen"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick action */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-white text-lg">Neuen Deal hinzufügen</h3>
          <p className="text-orange-100 text-sm mt-1">
            Teile den nächsten heißen Deal mit der Community.
          </p>
        </div>
        <Link
          href="/deals/new"
          className="bg-white text-orange-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-orange-50 transition-colors text-sm whitespace-nowrap"
        >
          + Deal hinzufügen
        </Link>
      </div>
    </div>
  );
}
