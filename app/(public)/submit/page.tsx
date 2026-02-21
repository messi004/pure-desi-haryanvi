"use client";

import { UploadCloud, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function SubmitPage() {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        socialLinks: '',
        demoLink: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (!res.ok) throw new Error('Submission failed');
            setSubmitted(true);
        } catch (err) {
            alert('An error occurred while submitting. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-black">
            <section className="py-20 relative border-b border-white/10 text-center">
                <div className="max-w-4xl mx-auto px-4 z-10 relative">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Submit Your Song to a <span className="text-yellow-500">Professional Music Label</span></h1>
                    <p className="text-xl text-gray-300">
                        Independent artists can submit their original music to Pure Desi Haryanvi for production, publishing, and promotion.
                    </p>
                </div>
            </section>

            <section className="py-12 bg-zinc-950 flex-grow">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

                    {submitted ? (
                        <div className="bg-zinc-900 border border-green-500/30 p-12 rounded-3xl text-center">
                            <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
                            <h2 className="text-3xl font-heading font-bold mb-4">Submission Successful!</h2>
                            <p className="text-gray-400 text-lg">Thank you for submitting your demo. Our A&R team will review it within 7 working days and get back to you.</p>
                        </div>
                    ) : (
                        <div className="bg-zinc-900 border border-white/5 p-8 md:p-12 rounded-3xl">

                            <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                                <div className={`text-sm font-bold ${step >= 1 ? 'text-yellow-500' : 'text-gray-500'}`}>1. Basic Details</div>
                                <div className={`text-sm font-bold ${step >= 2 ? 'text-yellow-500' : 'text-gray-500'}`}>2. Social & Links</div>
                                <div className={`text-sm font-bold ${step >= 3 ? 'text-yellow-500' : 'text-gray-500'}`}>3. Agreement</div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {step === 1 && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">Artist Name *</label>
                                            <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors" placeholder="Your stage name" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
                                            <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors" placeholder="you@example.com" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">Phone / WhatsApp Number *</label>
                                            <input type="tel" required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors" placeholder="+91 0000000000" />
                                        </div>
                                        <button type="button" onClick={() => {
                                            if (formData.name && formData.email && formData.phone) setStep(2);
                                            else alert('Please fill in all required fields.');
                                        }} className="w-full py-4 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all">
                                            Next Step
                                        </button>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">Instagram Profile URL</label>
                                            <input type="url" value={formData.socialLinks} onChange={e => setFormData({ ...formData, socialLinks: e.target.value })} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors" placeholder="https://instagram.com/yourprofile" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">Demo Link (Google Drive / Dropbox) *</label>
                                            <div className="relative">
                                                <UploadCloud className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                                                <input type="url" required value={formData.demoLink} onChange={e => setFormData({ ...formData, demoLink: e.target.value })} className="w-full bg-black border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors" placeholder="Paste link here..." />
                                            </div>
                                            <p className="text-xs text-gray-500 mt-2">Ensure the link visibility is set to "Anyone with the link".</p>
                                        </div>
                                        <div className="flex gap-4">
                                            <button type="button" onClick={() => setStep(1)} className="flex-1 py-4 bg-transparent border border-white/20 text-white font-bold rounded-xl hover:bg-white/5 transition-all">
                                                Back
                                            </button>
                                            <button type="button" onClick={() => {
                                                if (formData.demoLink) setStep(3);
                                                else alert('Please provide a demo link.');
                                            }} className="flex-[2] py-4 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all">
                                                Next Step
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                        <div className="bg-black border border-yellow-500/30 p-6 rounded-xl">
                                            <h3 className="text-lg font-bold text-yellow-500 mb-4">Submission Guidelines</h3>
                                            <ul className="list-disc list-inside text-gray-400 text-sm space-y-2">
                                                <li>Music must be 100% original. No remakes or unauthorized covers.</li>
                                                <li>By submitting, you confirm you own all rights to the provided audio.</li>
                                                <li>All submissions are reviewed within 7 working days.</li>
                                            </ul>
                                        </div>

                                        <label className="flex items-start space-x-3 cursor-pointer">
                                            <input type="checkbox" required className="mt-1 w-5 h-5 rounded border-white/10 bg-black text-yellow-500 focus:ring-yellow-500" />
                                            <span className="text-sm text-gray-300">I confirm that the submitted music is 100% original, and I agree to the Pure Desi Haryanvi terms and conditions.</span>
                                        </label>

                                        <div className="flex gap-4">
                                            <button type="button" onClick={() => setStep(2)} className="flex-1 py-4 bg-transparent border border-white/20 text-white font-bold rounded-xl hover:bg-white/5 transition-all" disabled={loading}>
                                                Back
                                            </button>
                                            <button type="submit" disabled={loading} className="flex-[2] py-4 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] disabled:opacity-50">
                                                {loading ? 'Submitting...' : 'Submit Demo'}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </form>
                        </div>
                    )}

                </div>
            </section>
        </div>
    );
}
