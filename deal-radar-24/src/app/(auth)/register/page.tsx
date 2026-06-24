import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">
          Konto erstellen
        </h1>
        <p className="text-slate-500 text-sm mb-8">
          Kostenlos starten – kein Credit Card erforderlich.
        </p>

        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="firstname"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Vorname
              </label>
              <input
                id="firstname"
                name="firstname"
                type="text"
                required
                placeholder="Max"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400"
              />
            </div>
            <div>
              <label
                htmlFor="lastname"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Nachname
              </label>
              <input
                id="lastname"
                name="lastname"
                type="text"
                required
                placeholder="Muster"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              E-Mail-Adresse
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="du@beispiel.de"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Passwort
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              placeholder="Min. 8 Zeichen"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-slate-900 placeholder-slate-400"
            />
          </div>

          <div className="flex items-start gap-2">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              required
              className="w-4 h-4 accent-orange-500 rounded mt-0.5 flex-shrink-0"
            />
            <label htmlFor="terms" className="text-sm text-slate-600">
              Ich akzeptiere die{" "}
              <Link href="#" className="text-orange-500 hover:text-orange-600">
                AGB
              </Link>{" "}
              und die{" "}
              <Link href="#" className="text-orange-500 hover:text-orange-600">
                Datenschutzerklärung
              </Link>
            </label>
          </div>

          <Link
            href="/dashboard"
            className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl text-center transition-colors mt-2"
          >
            Kostenlos registrieren
          </Link>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Bereits ein Konto?{" "}
          <Link
            href="/login"
            className="text-orange-500 hover:text-orange-600 font-medium"
          >
            Jetzt anmelden
          </Link>
        </p>
      </div>
    </div>
  );
}
