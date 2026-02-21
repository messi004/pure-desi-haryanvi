export default function PrivacyPolicyPage() {
    return (
        <div className="flex flex-col min-h-screen bg-black py-24">
            <div className="max-w-3xl mx-auto px-4 w-full">
                <h1 className="text-4xl font-heading font-bold mb-8 text-yellow-500">Privacy Policy</h1>

                <div className="prose prose-invert prose-yellow max-w-none">
                    <p><strong>Last Updated: {new Date().getFullYear()}</strong></p>

                    <p>Pure Desi Haryanvi respects your privacy. This Privacy Policy explains how we collect, use, and protect your personal information.</p>

                    <h2 className="text-2xl font-bold mt-8 mb-4 text-white">Information We Collect</h2>
                    <p>We may collect the following types of information when you interact with our website or services:</p>
                    <ul className="list-disc list-inside text-gray-300 space-y-2 mb-6">
                        <li>Name, email address, phone number</li>
                        <li>Artist submission details including demos, links, and social media profiles</li>
                        <li>Communication data from contact forms</li>
                    </ul>

                    <h2 className="text-2xl font-bold mt-8 mb-4 text-white">How We Use Information</h2>
                    <p>We use the collected information for the following purposes:</p>
                    <ul className="list-disc list-inside text-gray-300 space-y-2 mb-6">
                        <li>To contact artists and clients regarding their submissions or inquiries</li>
                        <li>To review music submissions and determine potential for publishing</li>
                        <li>To improve our services and website user experience</li>
                    </ul>

                    <h2 className="text-2xl font-bold mt-8 mb-4 text-white">Data Protection</h2>
                    <p>We do not sell, rent, or share your personal information with third parties unless required by law or necessary for the direct provision of our services (e.g., distributing music to platforms). We implement standard security measures to protect your data.</p>

                    <h2 className="text-2xl font-bold mt-8 mb-4 text-white">Consent</h2>
                    <p>By using this website, you agree to this Privacy Policy.</p>

                    <h2 className="text-2xl font-bold mt-8 mb-4 text-white">Contact Us</h2>
                    <p>If you have any questions about this Privacy Policy, please contact us at puredesimusic07@gmail.com</p>
                </div>
            </div>
        </div>
    );
}
