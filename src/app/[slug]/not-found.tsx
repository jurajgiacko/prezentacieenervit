import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#003DA5] to-[#001f5c] flex items-center justify-center px-4">
      <div className="text-center text-white max-w-md">
        <div className="text-6xl font-bold mb-4">404</div>
        <h1 className="text-2xl font-bold mb-3">Prezentace nenalezena</h1>
        <p className="text-white/70 mb-2">Tato prezentace neexistuje nebo byla odstranena.</p>
        <p className="text-white/60 mb-8 text-sm">Kontaktujte sveho obchodniho zastupce pro aktualni odkaz.</p>
        <div className="space-y-3">
          <Link
            href="/builder"
            className="block bg-white text-[#003DA5] px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
          >
            Vytvorit novou prezentaci
          </Link>
          <a
            href="mailto:obchod@enervit.cz"
            className="block text-white/70 hover:text-white underline text-sm transition-colors"
          >
            obchod@enervit.cz
          </a>
        </div>
      </div>
    </div>
  );
}
