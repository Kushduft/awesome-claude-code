import Link from "next/link";
import { MOCK_DEALS, CATEGORIES } from "@/lib/deals";

export default function DealsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Alle Deals</h2>
          <p className="text-slate-500 mt-1">{MOCK_DEALS.length} Deals insgesamt</p>
        </div>
        <Link
          href="/deals/new"
          className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
        >
          ➕ Deal hinzufügen
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <button className="px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-medium">
          Alle
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-sm font-medium hover:border-orange-300 hover:text-orange-600 transition-colors"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Deal grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {MOCK_DEALS.map((deal) => (
          <div
            key={deal.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all group"
          >
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">
                  {deal.category}
                </span>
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
              </div>

              <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-orange-600 transition-colors">
                {deal.title}
              </h3>
              <p className="text-slate-500 text-sm mb-4">{deal.description}</p>

              <div className="flex items-end justify-between">
                <div>
                  <span className="text-2xl font-bold text-slate-900">
                    €{deal.dealPrice}
                  </span>
                  <span className="text-slate-400 text-sm line-through ml-2">
                    €{deal.originalPrice}
                  </span>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-bold">
                  -{deal.discount}%
                </span>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                <div className="text-xs text-slate-400">
                  🏪 {deal.store} · läuft ab:{" "}
                  {new Date(deal.expiresAt).toLocaleDateString("de-DE")}
                </div>
                <a
                  href={deal.url}
                  className="text-orange-500 hover:text-orange-600 text-xs font-medium"
                >
                  Zum Deal →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
