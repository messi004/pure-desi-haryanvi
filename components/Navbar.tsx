"use client";

import Link from 'next/link';
import { Music, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                        <Music className="w-8 h-8 text-yellow-500" />
                        <span className="font-heading font-bold text-xl md:text-2xl tracking-wider text-white">Pure Desi Haryanvi</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-gray-300 hover:text-yellow-500 transition-colors">Home</Link>
                        <Link href="/about" className="text-gray-300 hover:text-yellow-500 transition-colors">About</Link>
                        <Link href="/services" className="text-gray-300 hover:text-yellow-500 transition-colors">Services</Link>
                        <Link href="/releases" className="text-gray-300 hover:text-yellow-500 transition-colors">Releases</Link>
                        <Link href="/contact" className="text-gray-300 hover:text-yellow-500 transition-colors">Contact</Link>
                    </div>
                    <div className="hidden md:flex">
                        <Link href="/submit" className="px-6 py-2 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-400 transition-all shadow-[0_0_15px_rgba(234,179,8,0.5)]">
                            Submit Song
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMobileMenu}
                            className="text-gray-300 hover:text-white focus:outline-none"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-8 h-8" />
                            ) : (
                                <Menu className="w-8 h-8" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-zinc-950 border-b border-white/10 shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
                        <Link href="/" onClick={toggleMobileMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yellow-500 hover:bg-white/5 transition-colors">Home</Link>
                        <Link href="/about" onClick={toggleMobileMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yellow-500 hover:bg-white/5 transition-colors">About</Link>
                        <Link href="/services" onClick={toggleMobileMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yellow-500 hover:bg-white/5 transition-colors">Services</Link>
                        <Link href="/releases" onClick={toggleMobileMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yellow-500 hover:bg-white/5 transition-colors">Releases</Link>
                        <Link href="/contact" onClick={toggleMobileMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yellow-500 hover:bg-white/5 transition-colors">Contact</Link>
                        <div className="pt-2">
                            <Link href="/submit" onClick={toggleMobileMenu} className="block w-full text-center px-6 py-3 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-400 transition-all shadow-[0_0_15px_rgba(234,179,8,0.5)]">
                                Submit Demo
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
