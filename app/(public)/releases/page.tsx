import { prisma } from "@/lib/prisma";
import Image from "next/image";
import { PlayCircle, Music } from "lucide-react";

export default async function ReleasesPage() {
    const releases = await prisma.release.findMany({
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="flex flex-col min-h-screen bg-black">
            <section className="py-20 relative border-b border-white/10 text-center">
                <div className="max-w-4xl mx-auto px-4 z-10 relative">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Haryanvi & Desi <span className="text-yellow-500">Music Releases</span></h1>
                    <p className="text-xl text-gray-300">
                        Explore original music released by Pure Desi Haryanavi, including singles, albums, and independent tracks.
                    </p>
                </div>
            </section>

            <section className="py-12 bg-zinc-950 flex-grow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {releases.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Music className="w-10 h-10 text-yellow-500" />
                            </div>
                            <h2 className="text-2xl font-bold mb-4">No Releases Yet</h2>
                            <p className="text-gray-400">Our first release is coming very soon. Stay tuned!</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {releases.map((release) => (
                                <div key={release.id} className="bg-zinc-900 rounded-2xl overflow-hidden border border-white/5 group relative">
                                    <div className="aspect-square bg-zinc-800 relative flex items-center justify-center overflow-hidden">
                                        {release.coverImage ? (
                                            <Image
                                                src={`/api/images/${release.id}`}
                                                alt={release.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <Music className="w-16 h-16 text-white/10 absolute z-0" />
                                        )}

                                        <div className="absolute inset-0 bg-black/60 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center z-20 backdrop-blur-sm">
                                            <div className="flex gap-4">
                                                {(release.youtubeUrl || release.spotifyUrl) ? (
                                                    <a
                                                        href={release.youtubeUrl || release.spotifyUrl || '#'}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-14 h-14 bg-yellow-500 rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform shadow-[0_0_15px_rgba(234,179,8,0.5)]"
                                                    >
                                                        <PlayCircle className="w-8 h-8" />
                                                    </a>
                                                ) : (
                                                    <span className="text-white font-bold">Coming Soon</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <h3 className="font-bold text-white text-lg mb-1 truncate">{release.title}</h3>
                                        <p className="text-yellow-500 text-sm truncate mb-3">{release.artist}</p>
                                        {release.genre && (
                                            <p className="text-xs text-gray-500 border border-white/10 rounded px-2 py-1 inline-block">{release.genre}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
