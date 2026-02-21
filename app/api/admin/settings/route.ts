import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import bcrypt from "bcryptjs";

export async function PUT(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user || !(session.user as any).id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const userId = (session.user as any).id;
        const { currentPassword, newEmail, newPassword } = await req.json();

        if (!currentPassword) {
            return NextResponse.json({ error: "Current password is required to make changes." }, { status: 400 });
        }

        if (!newEmail && !newPassword) {
            return NextResponse.json({ error: "No changes provided." }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            return NextResponse.json({ error: "User not found." }, { status: 404 });
        }

        const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
        if (!isPasswordValid) {
            return NextResponse.json({ error: "Incorrect current password." }, { status: 400 });
        }

        const updateData: any = {};

        if (newEmail && newEmail !== user.email) {
            // Check if email already exists
            const existingUser = await prisma.user.findUnique({
                where: { email: newEmail },
            });
            if (existingUser && existingUser.id !== userId) {
                return NextResponse.json({ error: "Email is already in use by another account." }, { status: 400 });
            }
            updateData.email = newEmail;
        }

        if (newPassword) {
            if (newPassword.length < 6) {
                return NextResponse.json({ error: "New password must be at least 6 characters long." }, { status: 400 });
            }
            updateData.password = await bcrypt.hash(newPassword, 10);
        }

        if (Object.keys(updateData).length === 0) {
            return NextResponse.json({ message: "No actual changes detected." }, { status: 200 });
        }

        await prisma.user.update({
            where: { id: userId },
            data: updateData,
        });

        return NextResponse.json({ success: true, message: "Settings updated successfully." });
    } catch (error: any) {
        console.error("Error updating settings:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
