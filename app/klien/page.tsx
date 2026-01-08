import { Building2, Landmark } from "lucide-react";
import React from 'react';

export const metadata = {
    title: "Klien Kami",
    description: "Daftar klien instansi pemerintah dan swasta yang telah bekerjasama dengan CV. Tri Nata Teknikindo.",
};

const ClientGroup = ({ icon: Icon, title, clients }: { icon: React.ElementType, title: string, clients: string[] }) => (
    <div className="mb-16">
        <div className="flex items-center gap-3 mb-8 justify-center">
            <Icon className="text-brand-blue" size={32} />
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-gray-900 text-center">{title}</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
            {clients.map((client, idx) => (
                <div key={idx} className="bg-white px-8 py-4 rounded-full border border-gray-200 shadow-sm text-gray-700 font-medium hover:bg-blue-50 hover:border-brand-blue hover:text-brand-blue transition-all cursor-default">
                    {client}
                </div>
            ))}
        </div>
    </div>
);

export default function Klien() {
    const govtClients = [
        "Kantor Pertanahan (BPN)",
        "Dinas Pendidikan",
        "Inspektorat Jenderal",
        "Rumah Sakit Umum Daerah",
        "Kementerian Agama Wilayah",
        "Dinas Komunikasi & Informatika",
        "Badan Pusat Statistik (BPS)"
    ];

    const privateClients = [
        "PT. Swasta Nasional Tbk",
        "CV. Mitra Abadi",
        "Yayasan Pendidikan Islam",
        "Klinik Kesehatan Utama",
        "Perusahaan Manufaktur",
        "Retail & Distributor",
        "Start-up Teknologi"
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            <section className="bg-brand-blue py-20 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Klien Kami</h1>
                    <p className="text-blue-100 max-w-2xl mx-auto">
                        Terima kasih atas kepercayaan yang diberikan kepada kami.
                    </p>
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <ClientGroup icon={Landmark} title="Instansi Pemerintah" clients={govtClients} />
                <div className="w-full h-px bg-gray-200 my-12 max-w-4xl mx-auto"></div>
                <ClientGroup icon={Building2} title="Perusahaan Swasta" clients={privateClients} />
            </section>
        </div>
    );
}
