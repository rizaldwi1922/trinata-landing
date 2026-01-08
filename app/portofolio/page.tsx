import { Laptop, Truck, Leaf } from "lucide-react";
import React from 'react';

export const metadata = {
    title: "Portofolio Project",
    description: "Portofolio proyek CV. Tri Nata Teknikindo dalam pengembangan software, pengadaan barang, dan kegiatan lingkungan.",
};

const PortfolioSection = ({ icon: Icon, title, projects }: { icon: React.ElementType, title: string, projects: string[] }) => (
    <div className="mb-16 last:mb-0">
        <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-brand-blue rounded-lg flex items-center justify-center text-white">
                <Icon size={24} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-gray-900">{title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
                <div key={idx} className="bg-white border border-gray-100 p-6 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1">
                    <div className="h-2 w-12 bg-gray-200 rounded-full mb-4"></div>
                    <h3 className="font-bold text-lg text-gray-800 mb-2">{project}</h3>
                    <p className="text-gray-500 text-sm">Project successful delivered.</p>
                </div>
            ))}
        </div>
    </div>
);

export default function Portofolio() {
    const categories = [
        {
            icon: Laptop,
            title: "Software & Sistem Informasi",
            projects: [
                "SIMRS Rumah Sakit (Web & Mobile)",
                "Warehouse Management System (WMS)",
                "Sistem Informasi Akademik",
                "Aplikasi HRIS & Payroll Enterprise",
                "Legal Document System",
                "Point of Sales (POS) Retail"
            ]
        },
        {
            icon: Truck,
            title: "Pengadaan Barang & Jasa Pemerintah",
            projects: [
                "Pengadaan 100+ Unit Komputer Dinas X",
                "Instalasi Jaringan & Server Kantor Pemerintahan",
                "Pengadaan Furniture Kantor Pelayanan Publik",
                "Supply ATK Tahunan Instansi Pemerintah",
                "Pengadaan Genset & Mesin Pendukung"
            ]
        },
        {
            icon: Leaf,
            title: "Action Learning & Lingkungan",
            projects: [
                "Program Pengelolaan Limbah Terpadu",
                "Kajian Lingkungan Hidup Strategis",
                "Pemberdayaan Masyarakat Desa Binaan",
                "Pelatihan Daur Ulang Sampah"
            ]
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            <section className="bg-slate-900 py-20 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Portofolio</h1>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Jejak karya dan kontribusi kami untuk klien
                    </p>
                </div>
            </section>

            <section className="py-16 container mx-auto px-4">
                {categories.map((cat, idx) => (
                    <PortfolioSection key={idx} {...cat} />
                ))}
            </section>
        </div>
    );
}
