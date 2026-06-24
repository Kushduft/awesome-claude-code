import Link from "next/link";
import { CATEGORIES } from "@/lib/deals";

export default function NewDealPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <Link
          href="/deals"
          className="text-slate-500 hover:text-orange-500 text-sm flex items-center gap-1 mb-4 transition-colors"
        >
          ← Zurück zu Deals
        </Link>
        <h2 className="text-2xl font-bold text-slate-900">Neuen Deal hinzufügen</h2>
        <p className="text-slate-500 mt-1">
          Fülle alle Felder aus, um deinen Deal einzureichen.
        </p>
      </div>

      <form className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Deal-Titel *
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            placeholder="z.B. Samsung Galaxy S25 Ultra – 22% Rabatt"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Beschreibung
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            placeholder="Beschreibe den Deal kurz..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400 resize-none"
          />
        </div>

        <div>
          <label
            htmlFor="url"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Deal-Link *
          </label>
          <input
            id="url"
            name="url"
            type="url"
            required
            placeholder="https://www.beispiel.de/produkt"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="originalPrice"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Originalpreis (€) *
            </label>
            <input
              id="originalPrice"
              name="originalPrice"
              type="number"
              step="0.01"
              required
              placeholder="199.99"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400"
            />
          </div>
          <div>
            <label
              htmlFor="dealPrice"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Deal-Preis (€) *
            </label>
            <input
              id="dealPrice"
              name="dealPrice"
              type="number"
              step="0.01"
              required
              placeholder="149.99"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Kategorie *
            </label>
            <select
              id="category"
              name="category"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 bg-white"
            >
              <option value="">Bitte wählen</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="store"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Shop *
            </label>
            <input
              id="store"
              name="store"
              type="text"
              required
              placeholder="z.B. Amazon, Saturn"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="expiresAt"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Ablaufdatum
          </label>
          <input
            id="expiresAt"
            name="expiresAt"
            type="date"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900"
          />
        </div>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Deal einreichen
          </button>
          <Link
            href="/deals"
            className="text-slate-500 hover:text-slate-700 font-medium px-4 py-3 transition-colors"
          >
            Abbrechen
          </Link>
        </div>
      </form>
    </div>
  );
}
