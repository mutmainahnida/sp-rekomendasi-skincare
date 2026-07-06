import { Link } from "@tanstack/react-router"
import { Leaf, Sparkles, Clock, Shield, ChevronRight, Star } from "lucide-react"
import { Button } from "../components/ui/button.tsx"

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-sm z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">SkinCare AI</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Masuk</Button>
            </Link>
            <Link to="/register">
              <Button size="sm">Daftar Gratis</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Sistem Pakar Berbasis AI
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Temukan Skincare
          <br />
          <span className="text-emerald-500">Terbaik untuk Kulitmu</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10">
          Analisis tipe kulit secara akurat dengan sistem pakar berbasis kecerdasan buatan dan dapatkan
          rekomendasi produk skincare yang dipersonalisasi.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link to="/register">
            <Button size="lg">
              Mulai Screening Gratis
              <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="lg">Sudah Punya Akun?</Button>
          </Link>
        </div>
        <div className="flex items-center justify-center gap-6 mt-10 text-sm text-gray-400">
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>27 karakteristik kulit dianalisis</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span>Hanya 3–5 menit</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Data aman & privat</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-3">Kenapa Pilih SkinCare AI?</h2>
          <p className="text-center text-gray-500 mb-10">
            Teknologi terdepan untuk memahami kebutuhan kulitmu secara mendalam.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: "🔬",
                title: "Analisis Akurat",
                desc: "Menggunakan certainty factor & forward-chaining untuk klasifikasi tipe kulit yang presisi.",
              },
              {
                icon: "🛡️",
                title: "Pre-screening Penyakit",
                desc: "Mendeteksi gejala kondisi kulit serius sebelum memberikan rekomendasi produk.",
              },
              {
                icon: "💡",
                title: "Rekomendasi Personal",
                desc: "Ranking produk dengan SAW (Simple Additive Weighting) sesuai profil kulitmu.",
              },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">Cara Kerja</h2>
        <div className="grid sm:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Daftar Akun", desc: "Buat akun gratis dalam 30 detik" },
            { step: "02", title: "Isi Kuesioner", desc: "Jawab 27 pertanyaan tentang kondisi kulitmu" },
            { step: "03", title: "Analisis AI", desc: "Sistem pakar menganalisis profilmu" },
            { step: "04", title: "Lihat Rekomendasi", desc: "Dapatkan daftar produk yang cocok" },
          ].map((s) => (
            <div key={s.step} className="text-center">
              <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center font-bold mx-auto mb-3">
                {s.step}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{s.title}</h3>
              <p className="text-sm text-gray-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-500 py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-3">Siap Mengenal Kulitmu?</h2>
          <p className="text-emerald-100 mb-8">
            Bergabung dan dapatkan rekomendasi skincare yang dipersonalisasi secara gratis.
          </p>
          <Link to="/register">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-emerald-50 focus:ring-white">
              Mulai Sekarang
              <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        © 2025 SkinCare AI — Sistem Pakar Rekomendasi Skincare
      </footer>
    </div>
  )
}
