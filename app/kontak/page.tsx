import { Mail, Phone, MapPin, Send } from "lucide-react";

export const metadata = {
    title: "Hubungi Kami",
    description: "Kontak CV. Tri Nata Teknikindo. Alamat, telepon, email, dan lokasi kantor pusat.",
};

export default function Kontak() {
    return (
        <div className="bg-slate-50 min-h-screen">
            <section className="bg-slate-900 py-20 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Hubungi Kami</h1>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Kami siap mendengar kebutuhan bisnis Anda.
                    </p>
                </div>
            </section>

            <section className="py-16 container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold font-heading text-gray-900 mb-6">Informasi Kontak</h2>

                        <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-brand-blue flex-shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Kantor Pusat</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Perum Juanda Harapan Permai AB-01, Wedi, Gedangan, <br />
                                    Sidoarjo, Jawa Timur 61254
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-brand-blue flex-shrink-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                                <a href="mailto:trinatateknikindo@gmail.com" className="text-gray-600 hover:text-brand-blue transition-colors">
                                    trinatateknikindo@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-brand-blue flex-shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Telepon / WhatsApp</h3>
                                <a href="https://wa.me/6281235515019" target="_blank" className="text-gray-600 hover:text-brand-blue transition-colors">
                                    0812-3551-5019
                                </a>
                            </div>
                        </div>

                        {/* Google Maps Embed */}
                        <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden shadow-md mt-8">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15827.665799757913!2d112.75336825!3d-7.36294715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7e4569ce55153%3A0x67340c2688f4b00e!2sPerum%20Juanda%20Harapan%20Permai!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg h-fit">
                        <h2 className="text-2xl font-bold font-heading text-gray-900 mb-6">Kirim Pesan</h2>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="Nama Anda" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="email@contoh.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Subjek</label>
                                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="Judul Pesan" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                                <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="Tulis pesan Anda disini..."></textarea>
                            </div>
                            <button className="w-full bg-brand-blue text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                                <Send size={18} /> Kirim Pesan
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
