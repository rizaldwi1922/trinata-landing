import { Code, Database, Server, Briefcase } from "lucide-react";
import React from 'react';

export const metadata = {
    title: "Layanan Kami",
    description: "Daftar layanan IT, pengembangan sistem, infrastruktur jaringan, dan konsultasi manajemen CV. Tri Nata Teknikindo.",
};

const ServiceCard = ({ icon: Icon, title, description, items }: { icon: React.ElementType, title: string, description: string, items: string[] }) => (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all hover:border-blue-100 group">
        <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
            <Icon size={28} />
        </div>
        <h3 className="text-2xl font-bold font-heading mb-4 text-gray-900">{title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
        <ul className="space-y-3">
            {items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 bg-brand-blue rounded-full mt-2 flex-shrink-0"></span>
                    {item}
                </li>
            ))}
        </ul>
    </div>
);

export default function Layanan() {
    const services = [
        {
            icon: Code,
            title: "Web & Application Development",
            description: "Pengembangan aplikasi web dan mobile yang responsif, modern, dan scalable sesuai kebutuhan bisnis.",
            items: [
                "Website Company Profile & E-Commerce",
                "Aplikasi Mobile (Android & iOS)",
                "Sistem Informasi Manajemen (SIM)",
                "Custom Web Application"
            ]
        },
        {
            icon: Database,
            title: "Enterprise System & Integrasi",
            description: "Solusi sistem terintegrasi untuk meningkatkan efisiensi operasional perusahaan skala besar.",
            items: [
                "Warehouse Management System (WMS)",
                "Human Resource Information System (HRIS)",
                "Sistem Informasi Rumah Sakit (SIMRS)",
                "API & System Integration"
            ]
        },
        {
            icon: Server,
            title: "IT Infrastructure & Networking",
            description: "Instalasi dan pemeliharaan infrastruktur TI yang handal dan aman.",
            items: [
                "Instalasi Jaringan LAN/WAN & WiFi",
                "Pemasangan & Maintenance CCTV",
                "Sistem Absensi Fingerprint/Face ID",
                "Setup Server & Data Center"
            ]
        },
        {
            icon: Briefcase,
            title: "Consultant Management",
            description: "Jasa konsultasi untuk optimalisasi proses bisnis dan manajemen teknologi.",
            items: [
                "IT Master Plan Consulting",
                "Business Process Reengineering",
                "Digital Transformation Strategy",
                "IT Audit & Security"
            ]
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            <section className="bg-brand-blue py-20 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Layanan Kami</h1>
                    <p className="text-blue-100 max-w-2xl mx-auto">
                        Solusi teknologi dan manajemen komprehensif untuk pertumbuhan bisnis Anda.
                    </p>
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </section>
        </div>
    );
}
