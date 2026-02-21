import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="font-heading font-bold text-2xl text-white mb-4">Pure Desi Haryanvi</h3>
                        <p className="text-gray-400 max-w-sm mb-6">
                            Professional music production studio and publishing company dedicated to creating and promoting original Desi and Haryanvi music.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/about" className="text-gray-400 hover:text-yellow-500 transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="text-gray-400 hover:text-yellow-500 transition-colors">Services</Link></li>
                            <li><Link href="/releases" className="text-gray-400 hover:text-yellow-500 transition-colors">Music Releases</Link></li>
                            <li><Link href="/submit" className="text-gray-400 hover:text-yellow-500 transition-colors">Submit Song</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-4">Contact Info</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" />
                                <span className="text-gray-400 text-sm">223, Sector 20, <br />Huda, Sirsa, Haryana, India</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FaWhatsapp className="w-5 h-5 text-yellow-500 shrink-0" />
                                <span className="text-gray-400 text-sm">+91 9350497707</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-yellow-500 shrink-0" />
                                <span className="text-gray-400 text-sm">puredesimusic07@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p className="text-gray-500 mb-4 md:mb-0">
                        &copy; {new Date().getFullYear()} Pure Desi Haryanvi. All rights reserved.
                    </p>
                    <div className="flex space-x-6">
                        <Link href="/privacy" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="text-gray-500 hover:text-white transition-colors">Terms & Conditions</Link>
                        <Link href="/copyright" className="text-gray-500 hover:text-white transition-colors">Copyright</Link>
                    </div>
                </div>
                <div className="mt-8 text-center">
                    <p className="text-gray-600 text-xs">Design & Developed by <a href="https://messidev.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline">Messi</a></p>
                </div>
            </div>
        </footer>
    );
}
