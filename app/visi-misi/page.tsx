import { Rocket, Target } from "lucide-react";

export const metadata = {
    title: "Visi & Misi",
    description: "Visi dan Misi CV. Tri Nata Teknikindo dalam memberikan layanan terbaik.",
};

export default function VisiMisi() {
    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Page Header */}
            <section className="bg-slate-900 py-20 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Visi & Misi</h1>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Arah dan tujuan jangka panjang kami
                    </p>
                </div>
            </section>

            <section className="py-16 container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Vision */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                        <div className="w-16 h-16 bg-blue-100 text-brand-blue rounded-2xl flex items-center justify-center mb-6 relative z-10">
                            <Target size={32} />
                        </div>
                        <h2 className="text-3xl font-bold font-heading mb-6 relative z-10">Visi</h2>
                        <p className="text-lg text-gray-600 leading-relaxed relative z-10">
                            &quot;Menjadi perusahaan yang mampu memberikan layanan dan solusi terbaik serta memiliki nilai tambah bagi customer.&quot;
                        </p>
                    </div>

                    {/* Mission */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                            <Rocket size={32} />
                        </div>
                        <h2 className="text-3xl font-bold font-heading mb-6 relative z-10">Misi</h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-4 relative z-10">
                            &quot;Berperan aktif dalam mengembangkan produk baru sesuai kebutuhan masyarakat dengan gaya modern dan kreatif.&quot;
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
