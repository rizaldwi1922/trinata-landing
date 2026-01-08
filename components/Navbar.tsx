'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Beranda', href: '/' },
    {
        name: 'Tentang Kami',
        href: '/tentang-kami',
        dropdown: [
            { name: 'Profil Perusahaan', href: '/tentang-kami' },
            { name: 'Visi & Misi', href: '/visi-misi' },
            { name: 'Struktur Organisasi', href: '/struktur-organisasi' },
        ]
    },
    { name: 'Layanan', href: '/layanan' },
    { name: 'Supplier', href: '/supplier' },
    { name: 'Portofolio', href: '/portofolio' },
    { name: 'Klien', href: '/klien' },
    { name: 'Kontak', href: '/kontak' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (path: string) => {
        if (path === '/' && pathname !== '/') return false;
        return pathname.startsWith(path);
    };

    return (
        <header className="fixed w-full bg-white/80 backdrop-blur-md z-50 shadow-sm border-b border-white/20">
            {/* Top Bar */}
            <div className="bg-brand-blue text-white py-2 text-sm hidden md:block">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <div className="flex space-x-6">
                        <span className="flex items-center gap-2">
                            <Phone size={14} /> 0812-3551-5019
                        </span>
                        <span className="flex items-center gap-2">
                            <Mail size={14} /> trinatateknikindo@gmail.com
                        </span>
                    </div>
                    <div className="text-xs opacity-90">
                        Business Management Solution Partner
                    </div>
                </div>
            </div>

            <nav className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="flex flex-col">
                            <span className="text-2xl md:text-3xl font-bold font-heading text-brand-blue tracking-tight leading-none group-hover:text-blue-700 transition-colors">
                                Tri Nata<span className="text-slate-900">.</span>
                            </span>
                            <span className="text-sm font-medium text-slate-500 tracking-[0.2em] uppercase">
                                Teknikindo
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative group"
                            >
                                <Link
                                    href={link.href}
                                    className={`font-medium transition-colors py-2 flex items-center gap-1 ${isActive(link.href)
                                            ? 'text-brand-blue font-bold'
                                            : 'text-gray-700 hover:text-brand-blue'
                                        }`}
                                >
                                    {link.name}
                                    {link.dropdown && <ChevronDown size={14} />}
                                    {isActive(link.href) && (
                                        <motion.div
                                            layoutId="navbar-indicator"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue rounded-full"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    )}
                                </Link>

                                {/* Dropdown */}
                                {link.dropdown && (
                                    <div className="absolute top-full left-0 w-56 bg-white shadow-xl rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 border border-gray-100">
                                        {link.dropdown.map((subItem) => (
                                            <Link
                                                key={subItem.name}
                                                href={subItem.href}
                                                className={`block px-4 py-2 text-sm transition-colors ${pathname === subItem.href
                                                        ? 'text-brand-blue bg-blue-50 font-medium'
                                                        : 'text-gray-600 hover:bg-blue-50 hover:text-brand-blue'
                                                    }`}
                                            >
                                                {subItem.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        <Link
                            href="/kontak"
                            className="bg-brand-blue text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 transform hover:-translate-y-0.5"
                        >
                            Hubungi Kami
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 text-gray-600"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 space-y-4">
                            {navLinks.map((link) => (
                                <div key={link.name} className="flex flex-col">
                                    <Link
                                        href={link.href}
                                        className={`font-medium py-2 flex justify-between items-center ${isActive(link.href) ? 'text-brand-blue' : 'text-gray-800'
                                            }`}
                                        onClick={() => !link.dropdown && setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                    {link.dropdown && (
                                        <div className="pl-4 border-l-2 border-gray-100 mt-1 space-y-2">
                                            {link.dropdown.map((subItem) => (
                                                <Link
                                                    key={subItem.name}
                                                    href={subItem.href}
                                                    className={`block text-sm py-1 ${pathname === subItem.href
                                                            ? 'text-brand-blue font-medium'
                                                            : 'text-gray-600'
                                                        }`}
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    {subItem.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="pt-4 border-t border-gray-100">
                                <Link
                                    href="/kontak"
                                    className="block w-full text-center bg-brand-blue text-white py-3 rounded-lg font-medium"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Hubungi Kami
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
