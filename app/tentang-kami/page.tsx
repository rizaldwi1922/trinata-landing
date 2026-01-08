import { Target, Heart } from "lucide-react";

export const metadata = {
    title: "Tentang Kami",
    description: "Sejarah dan profil CV. Tri Nata Teknikindo sebagai perusahaan solusi manajemen bisnis terpercaya sejak 2017.",
};

export default function TentangKami() {
    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Page Header */}
            <section className="bg-brand-blue py-20 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Tentang Perusahaan</h1>
                    <p className="text-blue-100 max-w-2xl mx-auto">
                        Mengenal lebih dekat CV. Tri Nata Teknikindo (TNT)
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16 container mx-auto px-4">
                <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 mb-12">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold font-heading mb-8 text-gray-900 border-l-4 border-brand-blue pl-4">
                            Profil Perusahaan
                        </h2>
                        <div className="prose prose-lg text-gray-600">
                            <p className="mb-6">
                                <strong>CV. Tri Nata Teknikindo (TNT)</strong> didirikan pada tahun 2017 sebagai perusahaan yang bergerak di bidang <em>Business Management Solution</em>. Kami berfokus pada penyediaan solusi IT, pengembangan sistem informasi enterprise, pengadaan barang, dan konsultasi manajemen untuk berbagai sektor industri.
                            </p>
                            <p className="mb-6">
                                Dengan pengalaman bertahun-tahun, kami telah dipercaya oleh berbagai instansi pemerintahan dan perusahaan swasta untuk menangani proyek-proyek strategis. Komitmen kami adalah memberikan layanan yang tidak hanya solutif tetapi juga memiliki nilai tambah bagi operasional klien kami.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10 not-prose">
                                <div className="bg-blue-50 p-6 rounded-xl">
                                    <h3 className="flex items-center gap-2 font-bold text-gray-900 mb-3">
                                        <Target className="text-brand-blue" /> Fokus Bisnis
                                    </h3>
                                    <p className="text-sm">IT Solution, System Integration, General Supplier, & Management Consulting.</p>
                                </div>
                                <div className="bg-blue-50 p-6 rounded-xl">
                                    <h3 className="flex items-center gap-2 font-bold text-gray-900 mb-3">
                                        <Heart className="text-brand-blue" /> Nilai Inti
                                    </h3>
                                    <p className="text-sm">Profesionalisme, Integritas, Inovasi, dan Kepuasan Pelanggan.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
