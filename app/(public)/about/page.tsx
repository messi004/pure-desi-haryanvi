import { CheckCircle2, History, Target } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen bg-black">
            {/* Header */}
            <section className="py-20 relative border-b border-white/10 overflow-hidden">
                <div className="absolute inset-0 bg-yellow-500/5 blur-[100px] rounded-full"></div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">About <span className="text-yellow-500">Pure Desi Haryanvi</span></h1>
                    <p className="text-xl text-gray-300">
                        An independent music label, studio, and digital music publishing platform focused on promoting Desi and Haryanvi music worldwide.
                    </p>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="bg-zinc-900 border border-white/5 p-10 rounded-3xl">
                            <div className="w-16 h-16 bg-yellow-500/10 flex items-center justify-center rounded-2xl mb-8">
                                <Target className="w-8 h-8 text-yellow-500" />
                            </div>
                            <h2 className="text-3xl font-heading font-bold mb-4">Our Vision</h2>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                To represent Haryanvi and Desi music globally while preserving its cultural authenticity. We strive to be the bridge that takes raw, rooted talent to international stages.
                            </p>
                        </div>
                        <div className="bg-zinc-900 border border-white/5 p-10 rounded-3xl">
                            <div className="w-16 h-16 bg-yellow-500/10 flex items-center justify-center rounded-2xl mb-8">
                                <History className="w-8 h-8 text-yellow-500" />
                            </div>
                            <h2 className="text-3xl font-heading font-bold mb-4">Our Mission</h2>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-6 h-6 text-yellow-500 mr-3 shrink-0" />
                                    <span className="text-gray-400 text-lg">Support independent music artists with professional guidance.</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-6 h-6 text-yellow-500 mr-3 shrink-0" />
                                    <span className="text-gray-400 text-lg">Protect original music through legal publishing and tracking.</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-6 h-6 text-yellow-500 mr-3 shrink-0" />
                                    <span className="text-gray-400 text-lg">Create long-term career opportunities in the rapidly evolving music industry.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="py-24 bg-zinc-950 border-t border-white/5">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-heading font-bold mb-6">Music Industry Experience</h2>
                    <p className="text-lg text-gray-400 mb-10 leading-relaxed">
                        With deep knowledge of music production, digital distribution, and YouTube music monetization, we help artists succeed beyond just releasing a song. We believe in building careers, not just tracks. Our team has the expertise to navigate the complex digital music landscape, ensuring your music reaches its maximum potential audience while you earn every royalty you deserve.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="p-4 bg-black border border-white/5 rounded-2xl">
                            <div className="text-yellow-500 font-bold mb-1">Production</div>
                            <div className="text-gray-500 text-sm">Industry Standard</div>
                        </div>
                        <div className="p-4 bg-black border border-white/5 rounded-2xl">
                            <div className="text-yellow-500 font-bold mb-1">Distribution</div>
                            <div className="text-gray-500 text-sm">Global Reach</div>
                        </div>
                        <div className="p-4 bg-black border border-white/5 rounded-2xl">
                            <div className="text-yellow-500 font-bold mb-1">Monetization</div>
                            <div className="text-gray-500 text-sm">YouTube Content ID</div>
                        </div>
                        <div className="p-4 bg-black border border-white/5 rounded-2xl">
                            <div className="text-yellow-500 font-bold mb-1">Branding</div>
                            <div className="text-gray-500 text-sm">Artist Development</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
