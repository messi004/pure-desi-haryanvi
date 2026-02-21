import Link from 'next/link';
import { Play, Mic2, Disc3, TrendingUp, Users, Video, Music, Contact } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import Image from 'next/image';

export default async function Home() {
  const featuredRelease = await prisma.release.findFirst({
    where: { isFeatured: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black z-10 opacity-90"></div>
          {/* Decorative background elements */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-yellow-500 text-sm font-semibold tracking-wide mb-6">
            PREMIUM HARYANVI MUSIC LABEL
          </span>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold mb-6 tracking-tight leading-tight">
            Best Haryanvi Music Studio & <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-200">
              Publishing Platform
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Pure Desi Haryanvi is a professional music production studio and publishing company turning your raw talent into globally recognized music.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/submit" className="px-8 py-4 bg-yellow-500 text-black font-bold rounded-full hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(234,179,8,0.4)] w-full sm:w-auto">
              Submit Your Song
            </Link>
            <Link href="/contact" className="px-8 py-4 bg-transparent border border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-all w-full sm:w-auto flex items-center justify-center gap-2">
              <Contact className="w-5 h-5" /> Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Release Section */}
      {featuredRelease && (
        <section className="py-20 bg-gradient-to-b from-black to-zinc-950 border-y border-white/5 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-heading font-bold mb-4 flex items-center justify-center gap-3">
                <Video className="text-yellow-500 w-8 h-8" />
                Featured <span className="text-yellow-500">Release</span>
              </h2>
              <p className="text-gray-400">Our latest premium track hitting the charts.</p>
            </div>

            <div className="bg-zinc-900 border border-yellow-500/20 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-10 shadow-2xl hover:border-yellow-500/50 transition-all">
              <div className="w-full md:w-1/3 aspect-square relative rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(234,179,8,0.15)] group">
                {featuredRelease.coverImage ? (
                  <Image src={`/api/images/${featuredRelease.id}`} alt={featuredRelease.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                ) : (
                  <div className="w-full h-full bg-zinc-800 flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                    <Music className="w-24 h-24 text-zinc-700" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link href={featuredRelease.youtubeUrl || featuredRelease.spotifyUrl || '#'} target="_blank" className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(234,179,8,0.5)] transform scale-75 group-hover:scale-100 transition-transform">
                    <Play className="w-8 h-8 ml-1" />
                  </Link>
                </div>
              </div>
              <div className="w-full md:w-2/3 space-y-6 text-center md:text-left">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-yellow-500 tracking-widest uppercase">{featuredRelease.genre || 'Trending Track'}</span>
                  <h3 className="text-3xl md:text-5xl font-heading font-black tracking-tight">{featuredRelease.title}</h3>
                  <p className="text-xl text-gray-300 font-medium">By {featuredRelease.artist}</p>
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
                  {featuredRelease.youtubeUrl && (
                    <Link href={featuredRelease.youtubeUrl} target="_blank" className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-full transition-colors flex items-center gap-2">
                      <Play className="w-5 h-5" /> Watch on YouTube
                    </Link>
                  )}
                  {featuredRelease.spotifyUrl && (
                    <Link href={featuredRelease.spotifyUrl} target="_blank" className="px-6 py-3 bg-[#1DB954] hover:bg-[#1ed760] text-white font-bold rounded-full transition-colors flex items-center gap-2">
                      <Music className="w-5 h-5" /> Listen on Spotify
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="py-12 border-y border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-heading font-bold text-yellow-500 mb-2">20+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Released Songs</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-yellow-500 mb-2">2+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Associated Artists</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-yellow-500 mb-2">20M+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Global Streams</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-yellow-500 mb-2">100%</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Copyright Protection</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Quick Cards */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4">Professional <span className="text-yellow-500">Services</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We provide complete end-to-end solutions for artists, singers, rappers, and musicians.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-900 border border-white/5 p-8 rounded-2xl hover:border-yellow-500/50 transition-colors group">
              <div className="w-14 h-14 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Disc3 className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Music Production</h3>
              <p className="text-gray-400 mb-6">High-quality beat production, vocal recording, mixing & mastering focusing on original Desi sound.</p>
              <Link href="/services" className="text-yellow-500 hover:text-yellow-400 font-medium inline-flex items-center">
                Learn more <TrendingUp className="w-4 h-4 ml-2" />
              </Link>
            </div>
            <div className="bg-zinc-900 border border-white/5 p-8 rounded-2xl hover:border-yellow-500/50 transition-colors group">
              <div className="w-14 h-14 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Digital Publishing</h3>
              <p className="text-gray-400 mb-6">Official release on Spotify, Apple Music, and YouTube with copyright protection & royalty collection.</p>
              <Link href="/services" className="text-yellow-500 hover:text-yellow-400 font-medium inline-flex items-center">
                Learn more <TrendingUp className="w-4 h-4 ml-2" />
              </Link>
            </div>
            <div className="bg-zinc-900 border border-white/5 p-8 rounded-2xl hover:border-yellow-500/50 transition-colors group">
              <div className="w-14 h-14 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Artist Development</h3>
              <p className="text-gray-400 mb-6">YouTube music promotion, Content ID, artist branding, and dedicated support for independent artists.</p>
              <Link href="/services" className="text-yellow-500 hover:text-yellow-400 font-medium inline-flex items-center">
                Learn more <TrendingUp className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-500"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-black mb-6">
            Looking for a professional Haryanvi music studio?
          </h2>
          <p className="text-black/80 text-xl mb-10">
            Submit your song today or book a studio session with us to start your musical journey.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/submit" className="px-8 py-4 bg-black text-white font-bold rounded-full hover:bg-zinc-800 transition-all shadow-xl">
              Submit Your Song
            </Link>
            <Link href="/contact" className="px-8 py-4 bg-transparent border-2 border-black text-black font-bold rounded-full hover:bg-black/10 transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
