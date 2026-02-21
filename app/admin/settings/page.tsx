"use client";

import { useState } from "react";
import { Lock, Mail, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

export default function AdminSettingsPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [currentPassword, setCurrentPassword] = useState("");
    const [newEmail, setNewEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (newPassword && newPassword !== confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        if (!newEmail && !newPassword) {
            setError("Please fill in a new email or a new password to update.");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("/api/admin/settings", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ currentPassword, newEmail, newPassword }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to update settings");
            }

            setSuccess(data.message || "Settings updated successfully!");
            setCurrentPassword("");
            setNewEmail("");
            setNewPassword("");
            setConfirmPassword("");

            if (newPassword || newEmail) {
                // Force user to log in again after changing credentials to make sure session remains synced/secure
                setTimeout(() => {
                    signOut({ callbackUrl: '/login' });
                }, 2000);
            }

        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-heading font-bold text-white mb-2">Account Settings</h1>
                <p className="text-gray-400">Update your administrator credentials.</p>
            </div>

            <div className="bg-zinc-950 border border-white/5 rounded-2xl p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-start space-x-3">
                            <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                            <p className="text-red-500 text-sm">{error}</p>
                        </div>
                    )}
                    {success && (
                        <div className="p-4 bg-green-500/10 border border-green-500/50 rounded-xl">
                            <p className="text-green-500 text-sm font-medium">{success}</p>
                            {success.includes("updated") && <p className="text-green-400 text-xs mt-1">Redirecting to login...</p>}
                        </div>
                    )}

                    <div>
                        <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">Verification Required</h3>
                        <label className="block text-sm text-gray-400 mb-2">Current Password <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <input
                                type="password"
                                required
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="w-full bg-black border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-yellow-500 outline-none transition-colors"
                                placeholder="Enter your current password to authorize changes"
                            />
                            <Lock className="w-5 h-5 text-gray-500 absolute left-4 top-3.5" />
                        </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/5">
                        <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">Update Email</h3>
                        <label className="block text-sm text-gray-400 mb-2">New Admin Email</label>
                        <div className="relative">
                            <input
                                type="email"
                                value={newEmail}
                                onChange={(e) => setNewEmail(e.target.value)}
                                className="w-full bg-black border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-yellow-500 outline-none transition-colors"
                                placeholder="Leave blank to keep unchanged"
                            />
                            <Mail className="w-5 h-5 text-gray-500 absolute left-4 top-3.5" />
                        </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/5">
                        <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">Update Password</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">New Password</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="w-full bg-black border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-yellow-500 outline-none transition-colors"
                                        placeholder="Leave blank to keep unchanged"
                                    />
                                    <Lock className="w-5 h-5 text-gray-500 absolute left-4 top-3.5" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Confirm New Password</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full bg-black border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-yellow-500 outline-none transition-colors"
                                        placeholder="Re-enter new password"
                                    />
                                    <Lock className="w-5 h-5 text-gray-500 absolute left-4 top-3.5" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-colors disabled:opacity-50"
                        >
                            {loading ? "Saving Changes..." : "Save Settings"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
