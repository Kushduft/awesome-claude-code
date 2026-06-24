import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900 flex flex-col items-center justify-center px-4 py-12">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <span className="text-2xl">🎯</span>
        <span className="font-bold text-xl text-white">
          Deal<span className="text-orange-400">Radar</span>24
        </span>
      </Link>
      {children}
    </div>
  );
}
