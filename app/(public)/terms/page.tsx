export default function TermsPage() {
    return (
        <div className="flex flex-col min-h-screen bg-black py-24">
            <div className="max-w-3xl mx-auto px-4 w-full">
                <h1 className="text-4xl font-heading font-bold mb-8 text-yellow-500">Terms and Conditions</h1>

                <div className="prose prose-invert prose-yellow max-w-none text-gray-300 space-y-6">
                    <p><strong>Last Updated: {new Date().getFullYear()}</strong></p>

                    <p>By accessing this website, you agree to the following terms and conditions:</p>

                    <h2 className="text-2xl font-bold mt-8 text-white">1. Intellectual Property</h2>
                    <p>All content on this website, including but not limited to textual material, graphics, logos, and audio/video files, is owned by Pure Desi Haryanavi unless stated otherwise. Unauthorized copying or misuse of content is strictly prohibited.</p>

                    <h2 className="text-2xl font-bold mt-8 text-white">2. Music Submissions</h2>
                    <p>Music submissions to Pure Desi Haryanavi do not guarantee selection or release. We reserve the right to accept or reject any submission solely at our discretion. Artists must ensure that all submitted materials are 100% original and do not infringe on any third-party rights.</p>

                    <h2 className="text-2xl font-bold mt-8 text-white">3. Modifications</h2>
                    <p>These terms may be updated at any time without prior notice. It is your responsibility to review the Terms and Conditions periodically for changes.</p>

                    <h2 className="text-2xl font-bold mt-8 text-white">4. Limitation of Liability</h2>
                    <p>Pure Desi Haryanavi shall not be held liable for any direct, indirect, or consequential loss or damage arising from your use of this website or the information contained herein.</p>

                    <h2 className="text-2xl font-bold mt-8 text-white">Contact</h2>
                    <p>For any questions regarding these Terms, please reach out to us at puredesimusic07@gmail.com</p>
                </div>
            </div>
        </div>
    );
}
