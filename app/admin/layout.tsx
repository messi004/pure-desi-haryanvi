import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Music, Inbox, Users, LogOut, Disc3, Settings } from "lucide-react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/login");
    }

    return (
        <div className="flex h-screen bg-black text-white relative z-50 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-zinc-950 border-r border-white/10 flex flex-col hidden md:flex h-full">
                <div className="p-6 border-b border-white/10 flex items-center space-x-2">
                    <Disc3 className="w-6 h-6 text-yellow-500" />
                    <span className="font-heading font-bold text-lg">Pure Desi Admin</span>
                </div>
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <Link href="/admin" className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-yellow-500/10 text-yellow-500 font-medium">
                        <LayoutDashboard className="w-5 h-5" />
                        <span>Dashboard</span>
                    </Link>
                    <Link href="/admin/submissions" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                        <Inbox className="w-5 h-5" />
                        <span>Submissions</span>
                    </Link>
                    <Link href="/admin/releases" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                        <Music className="w-5 h-5" />
                        <span>Releases</span>
                    </Link>
                    <Link href="/admin/inquiries" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                        <Users className="w-5 h-5" />
                        <span>Inquiries</span>
                    </Link>
                    <Link href="/admin/settings" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                        <Settings className="w-5 h-5" />
                        <span>Settings</span>
                    </Link>
                </nav>
                <div className="p-4 border-t border-white/10">
                    <Link href="/api/auth/signout" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-colors w-full">
                        <LogOut className="w-5 h-5" />
                        <span>Sign Out</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden">
                {/* Mobile Nav Top Bar */}
                <header className="md:hidden h-16 bg-zinc-950 border-b border-white/10 flex items-center justify-between px-4">
                    <span className="font-heading font-bold">PDH Admin</span>
                    <Link href="/api/auth/signout" className="text-red-400 text-sm">Sign Out</Link>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-zinc-900/50">
                    {children}
                </main>
            </div>
        </div>
    );
}
