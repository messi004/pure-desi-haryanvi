import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export default async function AdminSubmissionsPage() {
    const submissions = await prisma.submission.findMany({
        orderBy: { createdAt: "desc" },
    });

    async function updateStatus(id: string, newStatus: string) {
        "use server";
        await prisma.submission.update({
            where: { id },
            data: { status: newStatus },
        });
        revalidatePath("/admin/submissions");
    }

    async function deleteSubmission(id: string) {
        "use server";
        await prisma.submission.delete({ where: { id } });
        revalidatePath("/admin/submissions");
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-heading font-bold text-white">Song Submissions</h1>
            </div>

            <div className="bg-zinc-950 border border-white/5 rounded-2xl overflow-hidden">
                {submissions.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">No submissions found.</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-300">
                            <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Artist Info</th>
                                    <th className="px-6 py-4 font-medium">Demo Link</th>
                                    <th className="px-6 py-4 font-medium">Status</th>
                                    <th className="px-6 py-4 font-medium">Date</th>
                                    <th className="px-6 py-4 font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {submissions.map((sub) => (
                                    <tr key={sub.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-white mb-1">{sub.name}</div>
                                            <div className="text-xs text-gray-500">{sub.email}</div>
                                            <div className="text-xs text-gray-500">{sub.phone}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <a href={sub.demoLink} target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:underline">Listen Demo</a>
                                            {sub.socialLinks && (
                                                <div className="mt-1"><a href={sub.socialLinks} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline">Instagram View</a></div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${sub.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                                    sub.status === 'Approved' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                        sub.status === 'Rejected' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                            'bg-blue-500/10 text-blue-500 border-blue-500/20'
                                                }`}>
                                                {sub.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                                            {sub.createdAt.toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex space-x-2">
                                                <form action={updateStatus.bind(null, sub.id, "Under Review")}>
                                                    <button type="submit" className="text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded hover:bg-blue-500/20">Review</button>
                                                </form>
                                                <form action={updateStatus.bind(null, sub.id, "Approved")}>
                                                    <button type="submit" className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded hover:bg-green-500/20">Approve</button>
                                                </form>
                                                <form action={updateStatus.bind(null, sub.id, "Rejected")}>
                                                    <button type="submit" className="text-xs bg-red-500/10 text-red-400 px-2 py-1 rounded hover:bg-red-500/20">Reject</button>
                                                </form>
                                                <form action={deleteSubmission.bind(null, sub.id)}>
                                                    <button type="submit" className="text-xs bg-red-900/40 text-red-400 px-2 py-1 rounded hover:bg-red-900/60 transition-colors ml-2">Delete</button>
                                                </form>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
