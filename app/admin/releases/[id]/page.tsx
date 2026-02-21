import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import EditReleaseForm from "./EditReleaseForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function EditReleasePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const release = await prisma.release.findUnique({
        where: { id },
    });

    if (!release) {
        notFound();
    }

    return (
        <div className="space-y-8 max-w-2xl mx-auto">
            <div className="flex items-center space-x-4 mb-6">
                <Link href="/admin/releases" className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                    <ArrowLeft className="w-5 h-5 text-gray-400" />
                </Link>
                <h1 className="text-3xl font-heading font-bold text-white">Edit Release</h1>
            </div>

            <div className="bg-zinc-950 border border-white/5 p-6 md:p-8 rounded-2xl">
                <EditReleaseForm release={release} />
            </div>
        </div>
    );
}
