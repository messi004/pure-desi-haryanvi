import { Mic2, Globe, Youtube, Star, Check } from "lucide-react";
import Link from 'next/link';

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen bg-black">
            {/* Header */}
            <section className="py-20 relative border-b border-white/10 text-center">
                <div className="max-w-4xl mx-auto px-4 z-10 relative">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Music Production & <span className="text-yellow-500">Publishing Services</span></h1>
                    <p className="text-xl text-gray-300">
                        End-to-end solutions for Haryanvi & Desi independent artists.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-20">

                        {/* Service 1 */}
                        <div className="flex flex-col md:flex-row gap-12 items-center">
                            <div className="flex-1 w-full bg-zinc-900 border border-white/5 p-12 rounded-3xl relative overflow-hidden">
                                <Mic2 className="absolute -right-10 -bottom-10 w-64 h-64 text-yellow-500/5" />
                                <div className="w-16 h-16 bg-yellow-500/10 flex items-center justify-center rounded-2xl mb-6">
                                    <Mic2 className="w-8 h-8 text-yellow-500" />
                                </div>
                                <h2 className="text-3xl font-heading font-bold mb-4">Music Production Studio</h2>
                                <p className="text-gray-400 mb-6">Professional music production tailored to Haryanvi, Desi, Folk, Hip-Hop, and Rap genres.</p>
                                <ul className="space-y-3">
                                    {['Beat production', 'Vocal recording', 'Mixing & mastering', 'Song arrangement'].map(item => (
                                        <li key={item} className="flex items-center text-gray-300">
                                            <Check className="w-5 h-5 text-yellow-500 mr-3" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Service 2 */}
                        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
                            <div className="flex-1 w-full bg-zinc-900 border border-white/5 p-12 rounded-3xl relative overflow-hidden">
                                <Globe className="absolute -left-10 -bottom-10 w-64 h-64 text-yellow-500/5" />
                                <div className="w-16 h-16 bg-yellow-500/10 flex items-center justify-center rounded-2xl mb-6">
                                    <Globe className="w-8 h-8 text-yellow-500" />
                                </div>
                                <h2 className="text-3xl font-heading font-bold mb-4">Digital Music Publishing</h2>
                                <p className="text-gray-400 mb-6">We publish your music on all major global streaming platforms and collect your royalties.</p>
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <ul className="space-y-3">
                                        {['Spotify', 'Apple Music', 'JioSaavn'].map(item => (
                                            <li key={item} className="flex items-center text-gray-300">
                                                <Check className="w-5 h-5 text-yellow-500 mr-3" /> {item}
                                            </li>
                                        ))}
                                    </ul>
                                    <ul className="space-y-3">
                                        {['Gaana', 'Amazon Music', 'Wynk'].map(item => (
                                            <li key={item} className="flex items-center text-gray-300">
                                                <Check className="w-5 h-5 text-yellow-500 mr-3" /> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="flex flex-wrap gap-3 mt-6">
                                    <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 text-sm rounded-full border border-yellow-500/20">✔ Copyright protection</span>
                                    <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 text-sm rounded-full border border-yellow-500/20">✔ Royalty tracking</span>
                                </div>
                            </div>
                        </div>

                        {/* Service 3 & 4 */}
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-zinc-900 border border-white/5 p-10 rounded-3xl">
                                <div className="w-14 h-14 bg-red-500/10 flex items-center justify-center rounded-xl mb-6">
                                    <Youtube className="w-7 h-7 text-red-500" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">YouTube Music Promotion</h3>
                                <ul className="space-y-3">
                                    {['Official YouTube releases', 'Channel & content guidance', 'Copyright claim protection (Content ID)', 'Monetization support'].map(item => (
                                        <li key={item} className="flex items-start text-gray-400">
                                            <Check className="w-5 h-5 text-white/30 mr-3 shrink-0" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-zinc-900 border border-white/5 p-10 rounded-3xl">
                                <div className="w-14 h-14 bg-yellow-500/10 flex items-center justify-center rounded-xl mb-6">
                                    <Star className="w-7 h-7 text-yellow-500" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">Artist Development</h3>
                                <ul className="space-y-3">
                                    {['Music branding & identity', 'Release strategy', 'Career guidance', 'Long-term collaboration'].map(item => (
                                        <li key={item} className="flex items-start text-gray-400">
                                            <Check className="w-5 h-5 text-white/30 mr-3 shrink-0" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center border-t border-white/10">
                <h2 className="text-3xl font-bold mb-6">Ready to produce your next hit?</h2>
                <Link href="/contact" className="inline-block px-8 py-4 bg-yellow-500 text-black font-bold rounded-full hover:bg-yellow-400 transition-all font-heading tracking-wide">
                    Book a Studio Session
                </Link>
            </section>
        </div>
    );
}
