"use client";

import { MapPin, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { FaWhatsapp } from 'react-icons/fa';
export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
    };

    return (
        <div className="flex flex-col min-h-screen bg-black">
            {/* Header */}
            <section className="py-20 relative border-b border-white/10 text-center">
                <div className="max-w-4xl mx-auto px-4 z-10 relative">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Contact a <span className="text-yellow-500">Professional Music Studio</span> in Haryana</h1>
                    <p className="text-xl text-gray-300">
                        Looking for a trusted music production and publishing studio?<br />Get in touch with Pure Desi Haryanvi today.
                    </p>
                </div>
            </section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12">

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <h2 className="text-3xl font-heading font-bold mb-6">Get in Touch</h2>

                            <div className="bg-zinc-900 border border-white/5 p-6 rounded-2xl flex items-start space-x-4">
                                <div className="w-12 h-12 bg-yellow-500/10 flex items-center justify-center rounded-xl shrink-0">
                                    <MapPin className="w-6 h-6 text-yellow-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg mb-1">Location</h3>
                                    <p className="text-gray-400">223, Sector 20, <br />Huda, Sirsa, <br />Haryana, India</p>
                                </div>
                            </div>

                            <div className="bg-zinc-900 border border-white/5 p-6 rounded-2xl flex items-start space-x-4">
                                <div className="w-12 h-12 bg-yellow-500/10 flex items-center justify-center rounded-xl shrink-0">
                                    <Mail className="w-6 h-6 text-yellow-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg mb-1">Email</h3>
                                    <p className="text-gray-400">puredesimusic07@gmail.com</p>
                                </div>
                            </div>

                            <div className="bg-zinc-900 border border-white/5 p-6 rounded-2xl flex items-start space-x-4">
                                <div className="w-12 h-12 bg-yellow-500/10 flex items-center justify-center rounded-xl shrink-0">
                                    <FaWhatsapp className="w-6 h-6 text-yellow-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg mb-1">WhatsApp</h3>
                                    <p className="text-gray-400">+91 9350497707</p>
                                </div>
                            </div>

                            <div className="bg-zinc-900 border border-white/5 p-6 rounded-2xl flex items-start space-x-4">
                                <div className="w-12 h-12 bg-yellow-500/10 flex items-center justify-center rounded-xl shrink-0">
                                    <Clock className="w-6 h-6 text-yellow-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg mb-1">Studio Hours</h3>
                                    <p className="text-gray-400">Mon - Sat: 10:00 AM - 8:00 PM<br />Sunday: Closed</p>
                                </div>
                            </div>
                        </div>

                        {/* Smart Contact Form */}
                        <div className="bg-zinc-900 border border-white/5 p-8 sm:p-10 rounded-3xl">
                            <h2 className="text-2xl font-heading font-bold mb-6">Send us a message</h2>

                            {submitted ? (
                                <div className="text-center py-10">
                                    <div className="w-16 h-16 bg-green-500/10 flex items-center justify-center rounded-full mx-auto mb-4">
                                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                                    <p className="text-gray-400">We'll get back to you within 24 hours.</p>
                                    <button onClick={() => setSubmitted(false)} className="mt-6 text-yellow-500 text-sm hover:underline">
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={async (e) => {
                                    e.preventDefault();
                                    const form = e.currentTarget;
                                    const formData = new FormData(form);
                                    const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
                                    submitBtn.disabled = true;
                                    submitBtn.innerHTML = 'Sending...';

                                    try {
                                        const res = await fetch('/api/contact', {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify(Object.fromEntries(formData)),
                                        });
                                        if (!res.ok) throw new Error('Failed to submit form');
                                        setSubmitted(true);
                                    } catch (err) {
                                        alert('An error occurred while submitting the form. Please try again.');
                                    } finally {
                                        submitBtn.disabled = false;
                                        submitBtn.innerHTML = '<span class="flex items-center justify-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg> Send Message</span>';
                                    }
                                }} className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Name *</label>
                                        <input type="text" name="name" required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors" placeholder="Your Name" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
                                        <input type="email" name="email" required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors" placeholder="you@example.com" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">What is this regarding? *</label>
                                        <select name="queryType" required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors appearance-none">
                                            <option value="">Select an option...</option>
                                            <option value="Studio Booking">Studio Booking</option>
                                            <option value="Publishing">Publishing & Distribution</option>
                                            <option value="Promotion">YouTube Promotion</option>
                                            <option value="General">General Enquiry</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                                        <textarea name="message" required rows={4} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors resize-none" placeholder="How can we help you?"></textarea>
                                    </div>
                                    <button type="submit" className="w-full py-4 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] flex items-center justify-center gap-2">
                                        <Send className="w-5 h-5" /> Send Message
                                    </button>
                                </form>
                            )}
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
