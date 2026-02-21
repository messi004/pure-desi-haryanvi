import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Star, UploadCloud, Edit3 } from "lucide-react";
import CreateReleaseForm from "./CreateReleaseForm";

export default async function AdminReleasesPage() {
    const releases = await prisma.release.findMany({
        orderBy: { createdAt: "desc" },
    });

    async function deleteRelease(id: string) {
        "use server";
        await prisma.release.delete({ where: { id } });
        revalidatePath("/admin/releases");
        revalidatePath("/releases");
    }

    async function toggleFeatured(id: string, currentStatus: boolean) {
        "use server";
        await prisma.release.update({
            where: { id },
            data: { isFeatured: !currentStatus },
        });
        revalidatePath("/admin/releases");
        revalidatePath("/releases");
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-heading font-bold text-white">Manage Releases</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form area */}
                <div className="lg:col-span-1 bg-zinc-950 border border-white/5 p-6 rounded-2xl h-fit sticky top-6">
                    <h2 className="text-xl font-bold mb-6 text-yellow-500">Add New Release</h2>
                    <CreateReleaseForm />
                </div>

                {/* List area */}
                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-xl font-bold mb-6 text-white">Published Tracks</h2>
                    {releases.length === 0 ? (
                        <div className="text-center p-8 bg-zinc-950 border border-white/5 rounded-2xl text-gray-500">
                            No releases found. Add your first track.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {releases.map((release) => (
                                <div key={release.id} className="bg-zinc-950 border border-white/5 rounded-2xl overflow-hidden group">
                                    <div className="aspect-video bg-zinc-900 relative">
                                        {release.coverImage ? (
                                            <Image
                                                src={`/api/images/${release.id}`}
                                                alt={release.title}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center text-gray-600">No Image</div>
                                        )}
                                        {release.isFeatured && (
                                            <div className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full flex items-center">
                                                <Star className="w-3 h-3 mr-1" /> Featured
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-bold text-lg text-white truncate">{release.title}</h3>
                                        <p className="text-yellow-500 text-sm">{release.artist}</p>
                                        <p className="text-gray-500 text-xs mt-1">{release.genre || 'Unspecified genre'}</p>

                                        <div className="mt-4 flex justify-between items-center pt-4 border-t border-white/10">
                                            <form action={toggleFeatured.bind(null, release.id, release.isFeatured)}>
                                                <button type="submit" className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${release.isFeatured ? 'bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>
                                                    {release.isFeatured ? 'Unfeature' : 'Feature'}
                                                </button>
                                            </form>
                                            <div className="flex items-center space-x-2">
                                                <Link href={`/admin/releases/${release.id}`} className="text-blue-500 bg-blue-500/10 hover:bg-blue-500/20 p-1.5 rounded-lg transition-colors">
                                                    <Edit3 className="w-4 h-4" />
                                                </Link>
                                                <form action={deleteRelease.bind(null, release.id)}>
                                                    <button type="submit" className="text-red-500 bg-red-500/10 hover:bg-red-500/20 p-1.5 rounded-lg transition-colors">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
