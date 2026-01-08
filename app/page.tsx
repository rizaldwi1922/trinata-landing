import Link from "next/link";
import { ArrowRight, Shield, Users, Award } from "lucide-react";

export const metadata = {
  title: "Beranda | CV. Tri Nata Teknikindo",
  description: "CV. Tri Nata Teknikindo - Solusi IT profesional dan pengadaan barang terpercaya untuk instansi pemerintah dan swasta.",
};

export default function Home() {
  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-blue-900 to-slate-900 text-white min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90"></div>

        <div className="container mx-auto px-4 relative z-10 text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-blue-200 text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
            </span>
            Professional Business Management Solution
          </div>

          <h1 className="text-5xl md:text-7xl font-bold font-heading mb-8 leading-tight tracking-tight">
            Partner Terpercaya untuk <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-blue-100 to-white">
              Solusi IT & Pengadaan
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Solusi digital komprehensif, infrastruktur IT handal, dan layanan pengadaan terpercaya untuk mendukung pertumbuhan bisnis Anda.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              href="/layanan"
              className="px-8 py-4 bg-brand-blue hover:bg-blue-600 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
            >
              Lihat Layanan <ArrowRight size={20} />
            </Link>
            <Link
              href="/kontak"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg backdrop-blur-sm transition-all border border-white/10 flex items-center justify-center"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>

      {/* Stats / Trust Indicators */}
      <section className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-brand-blue flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-brand-blue">
              <Award size={24} />
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-900">Sejak 2017</h3>
              <p className="text-gray-500 text-sm">Pengalaman Teruji</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-brand-blue flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-brand-blue">
              <Users size={24} />
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-900">Klien Trusted</h3>
              <p className="text-gray-500 text-sm">Swasta & Pemerintah</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-brand-blue flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-brand-blue">
              <Shield size={24} />
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-900">Legalitas Resmi</h3>
              <p className="text-gray-500 text-sm">CV Tri Nata Teknikindo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brief Services */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">Layanan Unggulan</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kami menyediakan solusi komprehensif mulai dari pengembangan sistem IT hingga pengadaan sarana dan prasarana kantor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 hover:-translate-y-2">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-brand-blue mb-8 group-hover:scale-110 transition-transform duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-brand-blue transition-colors">Web & App Development</h3>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Pembuatan website company profile, sistem informasi, dan aplikasi mobile android/iOS modern dengan teknologi terkini.
            </p>
            <Link href="/layanan" className="inline-flex items-center gap-2 text-brand-blue font-semibold group-hover:gap-3 transition-all">
              Selengkapnya <ArrowRight size={18} />
            </Link>
          </div>

          {/* Card 2 */}
          <div className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 hover:-translate-y-2">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-brand-blue mb-8 group-hover:scale-110 transition-transform duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-brand-blue transition-colors">IT Infrastructure</h3>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Instalasi jaringan (networking), CCTV, fingerprint, dan pengadaan perangkat keras IT (hardware) untuk perkantoran.
            </p>
            <Link href="/layanan" className="inline-flex items-center gap-2 text-brand-blue font-semibold group-hover:gap-3 transition-all">
              Selengkapnya <ArrowRight size={18} />
            </Link>
          </div>

          {/* Card 3 */}
          <div className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 hover:-translate-y-2">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-brand-blue mb-8 group-hover:scale-110 transition-transform duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7h-9"></path><path d="M14 17H5"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-brand-blue transition-colors">General Supplier</h3>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Pengadaan ATK, furniture kantor, elektronik, dan berbagai kebutuhan operasional instansi pemerintah maupun swasta.
            </p>
            <Link href="/supplier" className="inline-flex items-center gap-2 text-brand-blue font-semibold group-hover:gap-3 transition-all">
              Selengkapnya <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="bg-brand-blue rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -ml-16 -mb-16"></div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Siap Berkolaborasi?</h2>
            <p className="text-blue-100 mb-8 text-lg">
              Diskusikan kebutuhan proyek IT atau pengadaan barang Anda bersama tim kami. Kami siap memberikan penawaran terbaik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/kontak"
                className="px-8 py-3 bg-white text-brand-blue font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                Hubungi Kami Sekarang
              </Link>
              <Link
                href="https://wa.me/6281235515019"
                target="_blank"
                className="px-8 py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                Chat WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
