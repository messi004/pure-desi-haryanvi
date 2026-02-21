import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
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
        const imageFile = formData.get("coverImage") as File | null;

        if (!title || !artist) {
            return NextResponse.json({ error: "Title and artist are required." }, { status: 400 });
        }

        let updateData: any = {
            title,
            artist,
            genre,
            spotifyUrl,
            youtubeUrl,
            isFeatured,
        };

        if (imageFile && imageFile.size > 0) {
            const arrayBuffer = await imageFile.arrayBuffer();
            updateData.coverImage = Buffer.from(new Uint8Array(arrayBuffer));
        }

        const { id } = await params;

        const updatedRelease = await prisma.release.update({
            where: { id },
            data: updateData,
        });

        return NextResponse.json({ success: true, release: updatedRelease }, { status: 200 });
    } catch (error: any) {
        console.error("Error updating release:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
