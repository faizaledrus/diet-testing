import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark text-white">
      <nav className="flex items-center justify-between p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">
          <span className="text-primary">DIET</span> SEKARANG
        </h1>
        <div className="flex gap-3">
          <Link href="/login">
            <Button variant="ghost" className="text-white hover:text-primary">Masuk</Button>
          </Link>
          <Link href="/register">
            <Button className="bg-primary text-dark hover:bg-primary-dark font-semibold">Daftar Gratis</Button>
          </Link>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl font-bold mb-6">
          Pantau diet kamu dengan <span className="text-primary">AI</span>
        </h2>
        <p className="text-xl text-white/70 max-w-2xl mx-auto mb-8">
          Foto makanan kamu, biar AI yang hitung kalorinya. Track berat badan,
          olahraga, dan progress diet kamu — semua di satu tempat.
        </p>
        <Link href="/register">
          <Button size="lg" className="bg-primary text-dark hover:bg-primary-dark font-semibold text-lg px-8 py-6">
            Mulai Sekarang →
          </Button>
        </Link>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-3 gap-8">
          {[
            { icon: "📷", title: "AI Food Scanner", desc: "Foto makanan, AI langsung estimasi kalori, protein, karbo, dan lemak." },
            { icon: "📊", title: "Dashboard Lengkap", desc: "Pantau berat badan, kalori harian, macro, streak, dan progress kamu." },
            { icon: "🏃", title: "Log Aktivitas", desc: "Catat olahraga dan lihat berapa kalori yang kamu bakar hari ini." },
          ].map((f) => (
            <div key={f.title} className="bg-white/5 rounded-2xl p-8 text-center">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-white/60">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-white/40 text-sm">
        © 2026 DIET SEKARANG. All rights reserved.
      </footer>
    </div>
  );
}
