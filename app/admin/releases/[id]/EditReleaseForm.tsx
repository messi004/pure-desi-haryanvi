"use client";

import { UploadCloud } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function EditReleaseForm({ release }: { release: any }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [previewUrl, setPreviewUrl] = useState<string | null>(release.coverImage ? `/api/images/${release.id}` : null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setPreviewUrl(release.coverImage ? `/api/images/${release.id}` : null);
        }
    };

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const form = e.currentTarget;
        const formData = new FormData(form);

        const title = formData.get("title") as string;
        const artist = formData.get("artist") as string;
        const spotifyUrl = formData.get("spotifyUrl") as string;
        const youtubeUrl = formData.get("youtubeUrl") as string;

        if (title.length < 2) {
            setError("Title must be at least 2 characters long.");
            setLoading(false);
            return;
        }

        if (artist.length < 2) {
            setError("Artist must be at least 2 characters long.");
            setLoading(false);
            return;
        }

        if (spotifyUrl && !spotifyUrl.includes("spotify.com")) {
            setError("Please enter a valid Spotify URL.");
            setLoading(false);
            return;
        }

        if (youtubeUrl && !youtubeUrl.includes("youtube.com") && !youtubeUrl.includes("youtu.be")) {
            setError("Please enter a valid YouTube URL.");
            setLoading(false);
            return;
        }

        try {
            const res = await fetch(`/api/admin/releases/${release.id}`, {
                method: "PUT",
                body: formData,
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Failed to update release");
            }

            router.push("/admin/releases");
            router.refresh();
        } catch (err: any) {
            setError(err.message);
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="p-3 bg-red-500/10 border border-red-500 text-red-500 rounded-xl text-sm">{error}</div>}
            <div>
                <label className="block text-sm text-gray-400 mb-1">Song Title *</label>
                <input type="text" name="title" defaultValue={release.title} required className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 text-white focus:border-yellow-500 outline-none" />
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Artist Name *</label>
                <input type="text" name="artist" defaultValue={release.artist} required className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 text-white focus:border-yellow-500 outline-none" />
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Genre</label>
                <input type="text" name="genre" defaultValue={release.genre || ""} className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 text-white focus:border-yellow-500 outline-none" />
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Spotify URL</label>
                <input type="url" name="spotifyUrl" defaultValue={release.spotifyUrl || ""} className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 text-white focus:border-yellow-500 outline-none" placeholder="https://open.spotify.com/..." />
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">YouTube URL</label>
                <input type="url" name="youtubeUrl" defaultValue={release.youtubeUrl || ""} className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 text-white focus:border-yellow-500 outline-none" placeholder="https://youtube.com/..." />
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Cover Image (Optional)</label>
                <div className="relative border-2 border-dashed border-white/10 rounded-xl p-4 text-center hover:border-yellow-500 transition-colors">
                    <input type="file" name="coverImage" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                    {previewUrl ? (
                        <div className="relative w-48 h-48 mx-auto rounded-lg overflow-hidden border border-white/10 shadow-lg">
                            <Image src={previewUrl} alt="Preview" fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                <span className="text-white text-sm font-medium">Click to change image</span>
                            </div>
                        </div>
                    ) : (
                        <>
                            <UploadCloud className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                            <span className="text-sm text-gray-400 block mb-1">Click to upload new image (leave empty to keep current)</span>
                            <span className="text-xs text-gray-500 block">Recommended: 1000x1000px (1:1 Square)</span>
                        </>
                    )}
                </div>
            </div>
            <div className="flex items-center mt-2">
                <input type="checkbox" name="isFeatured" defaultChecked={release.isFeatured} className="mr-2" />
                <label className="text-sm text-gray-300">Feature on Home Page</label>
            </div>
            <button type="submit" disabled={loading} className="w-full mt-6 py-3 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-colors disabled:opacity-50">
                {loading ? "Saving..." : "Save Changes"}
            </button>
        </form>
    );
}
