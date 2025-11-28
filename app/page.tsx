import Link from "next/link";
export default function Home() {
  return (
    <main className="relative h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/background/hero.mp4" type="video/mp4" />
      </video>

      {/* Optional dark overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full text-white text-center px-4  pb-10">
        <p className="text-sm tracking-wide uppercase opacity-90">
          GeoNLI: Geographic Natural Language Interface
        </p>
        <h1 className="text-4xl md:text-6xl font-bold mt-4">IIT Kanpur</h1>
        AI powered chatbot for Geospatial Analysis import Link from "next/link";
        <Link href="/mapTiler">
          <button className="mt-6 flex items-center gap-2 rounded-full border border-white px-6 py-3 text-sm uppercase tracking-wide hover:bg-white hover:text-black transition">
            <span className="text-lg">→</span>
          </button>
        </Link>
      </div>
    </main>
  );
}
