import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#003DA5] to-[#001f5c] flex items-center justify-center px-4">
      <div className="text-center text-white max-w-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">ENERVIT</h1>
        <p className="text-xl text-white/70 mb-8">B2B Presentation Builder</p>
        <Link
          href="/builder"
          className="inline-block bg-white text-[#003DA5] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
        >
          Vytvorit prezentaci
        </Link>
      </div>
    </div>
  );
}
