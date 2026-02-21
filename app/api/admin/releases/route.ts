import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const formData = await req.formData();

        const title = formData.get("title") as string;
        const artist = formData.get("artist") as string;
        const genre = formData.get("genre") as string;
        const spotifyUrl = formData.get("spotifyUrl") as string;
        const youtubeUrl = formData.get("youtubeUrl") as string;
        const isFeatured = formData.get("isFeatured") === "on";
        const imageFile = formData.get("coverImage") as File;

        if (!title || !artist) {
            return NextResponse.json({ error: "Title and artist are required." }, { status: 400 });
        }

        let coverImageBytes: Uint8Array | null = null;
        if (imageFile && imageFile.size > 0) {
            const arrayBuffer = await imageFile.arrayBuffer();
            coverImageBytes = new Uint8Array(arrayBuffer);
        }

        const release = await prisma.release.create({
            data: {
                title,
                artist,
                genre,
                spotifyUrl,
                youtubeUrl,
                isFeatured,
                coverImage: coverImageBytes ? Buffer.from(coverImageBytes) : undefined,
            },
        });

        return NextResponse.json({ success: true, release }, { status: 201 });
    } catch (error: any) {
        console.error("Error creating release:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
