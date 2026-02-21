import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export default async function AdminInquiriesPage() {
    const inquiries = await prisma.inquiry.findMany({
        orderBy: { createdAt: "desc" },
    });

    async function toggleReadStatus(id: string, currentStatus: boolean) {
        "use server";
        await prisma.inquiry.update({
            where: { id },
            data: { isRead: !currentStatus },
        });
        revalidatePath("/admin/inquiries");
    }

    async function deleteInquiry(id: string) {
        "use server";
        await prisma.inquiry.delete({ where: { id } });
        revalidatePath("/admin/inquiries");
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-heading font-bold text-white">Contact Inquiries</h1>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {inquiries.length === 0 ? (
                    <div className="text-gray-500 p-8 text-center bg-zinc-950 border border-white/5 rounded-2xl">
                        No inquiries directly received yet.
                    </div>
                ) : (
                    inquiries.map((inq) => (
                        <div key={inq.id} className={`bg-zinc-950 border border-white/5 p-6 rounded-2xl relative ${!inq.isRead ? 'border-l-4 border-l-yellow-500' : 'opacity-70'}`}>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-lg text-white">{inq.name} <span className="text-xs ml-2 text-gray-500 font-normal">{inq.createdAt.toLocaleString()}</span></h3>
                                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-400">
                                        <a href={`mailto:${inq.email}`} className="hover:text-yellow-500">{inq.email}</a>
                                        {inq.phone && <span>• {inq.phone}</span>}
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className="px-3 py-1 bg-white/5 text-gray-300 text-xs rounded-full border border-white/10 uppercase tracking-wide">
                                        {inq.queryType}
                                    </span>
                                    <div className="flex gap-2 mt-2">
                                        <form action={toggleReadStatus.bind(null, inq.id, inq.isRead)}>
                                            <button type="submit" className="text-xs bg-white/5 text-white px-3 py-1 rounded hover:bg-white/10 transition-colors">
                                                {inq.isRead ? "Mark as Unread" : "Mark as Read"}
                                            </button>
                                        </form>
                                        <form action={deleteInquiry.bind(null, inq.id)}>
                                            <button type="submit" className="text-xs bg-red-500/10 text-red-500 px-3 py-1 rounded hover:bg-red-500/20 transition-colors">
                                                Delete
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-black/50 p-4 rounded-xl text-gray-300 border border-white/5 whitespace-pre-wrap">
                                {inq.message}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
