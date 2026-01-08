import { Monitor, Printer, Camera, Armchair, PenTool } from "lucide-react";

export const metadata = {
    title: "Supplier & Pengadaan",
    description: "Layanan pengadaan barang komputer, ATK, furniture, dan elektronik untuk instansi pemerintah dan swasta.",
};

export default function Supplier() {
    const categories = [
        {
            icon: Monitor,
            title: "Perangkat Komputer & IT",
            items: ["PC Desktop & All-in-One", "Laptop / Notebook", "Server & Workstation", "Networking Device (Router, Switch)"]
        },
        {
            icon: PenTool,
            title: "Alat Tulis Kantor (ATK)",
            items: ["Kertas & Dokumen", "Alat Tulis & Folder", "Office Supplies", "Mesin Penghancur Kertas"]
        },
        {
            icon: Camera,
            title: "CCTV & Keamanan",
            items: ["IP Camera Indoor/Outdoor", "DVR / NVR System", "Access Control Door", "Fingerprint Attendance"]
        },
        {
            icon: Armchair,
            title: "Furniture Kantor",
            items: ["Meja & Kursi Kerja", "Lemari Arsip / Filling Cabinet", "Rak Penyimpanan", "Partisi Ruangan"]
        },
        {
            icon: Printer,
            title: "Elektronik Pendukung",
            items: ["Printer & Scanner", "Proyektor & Layar", "Sound System / Speaker", "Televisi / Display"]
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            <section className="bg-slate-900 py-20 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Supplier & Pengadaan</h1>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Partner terpercaya untuk kebutuhan pengadaan barang operasional kantor.
                    </p>
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((cat, idx) => (
                        <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all">
                            <div className="bg-blue-50 p-6 flex items-center justify-center">
                                <cat.icon size={48} className="text-brand-blue" />
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl font-bold font-heading mb-4 text-gray-900">{cat.title}</h3>
                                <ul className="space-y-3">
                                    {cat.items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-600 text-sm border-b border-gray-50 last:border-0 pb-2 last:pb-0">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
