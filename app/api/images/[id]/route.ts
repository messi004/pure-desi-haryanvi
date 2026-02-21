import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const release = await prisma.release.findUnique({
            where: { id },
            select: { coverImage: true },
        });

        if (!release || !release.coverImage) {
            return new NextResponse("Image not found", { status: 404 });
        }

        return new NextResponse(release.coverImage, {
            headers: {
                "Content-Type": "image/jpeg",
                "Cache-Control": "public, max-age=31536000, immutable",
            },
        });
    } catch (error) {
        console.error("Error serving image", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
