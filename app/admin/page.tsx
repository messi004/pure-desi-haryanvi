import { prisma } from "@/lib/prisma";
import { Inbox, Music, Users } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
    const [submissionsCount, releasesCount, inquiriesCount] = await Promise.all([
        prisma.submission.count({ where: { status: "Pending" } }),
        prisma.release.count(),
        prisma.inquiry.count({ where: { isRead: false } }),
    ]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-heading font-bold text-white mb-2">Welcome Back, Admin</h1>
                <p className="text-gray-400">Here's a quick overview of what's happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Submissions Stats */}
                <div className="bg-zinc-950 border border-white/5 p-6 rounded-2xl relative overflow-hidden group">
                    <div className="flex items-center justify-between relative z-10">
                        <div>
                            <p className="text-gray-400 text-sm font-medium">Pending Submissions</p>
                            <h2 className="text-4xl font-bold text-white mt-1">{submissionsCount}</h2>
                        </div>
                        <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                            <Inbox className="w-6 h-6 text-blue-500" />
                        </div>
                    </div>
                    <Link href="/admin/submissions" className="mt-6 inline-block text-blue-400 text-sm hover:underline relative z-10">
                        View all submissions &rarr;
                    </Link>
                    <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-blue-500/5 rounded-full group-hover:scale-150 transition-transform blur-xl"></div>
                </div>

                {/* Releases Stats */}
                <div className="bg-zinc-950 border border-white/5 p-6 rounded-2xl relative overflow-hidden group">
                    <div className="flex items-center justify-between relative z-10">
                        <div>
                            <p className="text-gray-400 text-sm font-medium">Total Releases</p>
                            <h2 className="text-4xl font-bold text-white mt-1">{releasesCount}</h2>
                        </div>
                        <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center">
                            <Music className="w-6 h-6 text-yellow-500" />
                        </div>
                    </div>
                    <Link href="/admin/releases" className="mt-6 inline-block text-yellow-500 text-sm hover:underline relative z-10">
                        Manage releases &rarr;
                    </Link>
                    <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-yellow-500/5 rounded-full group-hover:scale-150 transition-transform blur-xl"></div>
                </div>

                {/* Inquiries Stats */}
                <div className="bg-zinc-950 border border-white/5 p-6 rounded-2xl relative overflow-hidden group">
                    <div className="flex items-center justify-between relative z-10">
                        <div>
                            <p className="text-gray-400 text-sm font-medium">Unread Inquiries</p>
                            <h2 className="text-4xl font-bold text-white mt-1">{inquiriesCount}</h2>
                        </div>
                        <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                            <Users className="w-6 h-6 text-green-500" />
                        </div>
                    </div>
                    <Link href="/admin/inquiries" className="mt-6 inline-block text-green-500 text-sm hover:underline relative z-10">
                        View messages &rarr;
                    </Link>
                    <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-green-500/5 rounded-full group-hover:scale-150 transition-transform blur-xl"></div>
                </div>
            </div>
        </div>
    );
}
