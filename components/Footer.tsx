import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-bold font-heading mb-6 flex items-center gap-2">
                            <span className="text-brand-blue">Tri Nata</span> Teknikindo
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            Solusi terpercaya untuk kebutuhan IT, sistem informasi enterprise,
                            dan pengadaan barang pemerintah & swasta. Memberikan layanan profesional
                            sejak 2017.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-blue hover:text-white transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-blue hover:text-white transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-blue hover:text-white transition-all">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold font-heading mb-6">Tautan Cepat</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="/tentang-kami" className="hover:text-brand-blue transition-colors">Tentang Perusahaan</Link></li>
                            <li><Link href="/layanan" className="hover:text-brand-blue transition-colors">Layanan IT & Sistem</Link></li>
                            <li><Link href="/supplier" className="hover:text-brand-blue transition-colors">Supplier & Pengadaan</Link></li>
                            <li><Link href="/portofolio" className="hover:text-brand-blue transition-colors">Portofolio Project</Link></li>
                            <li><Link href="/karir" className="hover:text-brand-blue transition-colors">Karir</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold font-heading mb-6">Layanan Utama</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li>Web & App Development</li>
                            <li>Sistem Informasi Manajemen (SIM)</li>
                            <li>IT Infrastructure & Networking</li>
                            <li>Pengadaan Komputer & ATK</li>
                            <li>Consultant Management</li>
                            <li>Maintenance & Support</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-bold font-heading mb-6">Hubungi Kami</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-brand-blue flex-shrink-0 mt-1" size={18} />
                                <span>
                                    Perum Juanda Harapan Permai AB-01, Wedi, Gedangan, Sidoarjo, Jawa Timur 61254
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-brand-blue flex-shrink-0" size={18} />
                                <span>0812-3551-5019</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-brand-blue flex-shrink-0" size={18} />
                                <span>trinatateknikindo@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} CV. Tri Nata Teknikindo. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
