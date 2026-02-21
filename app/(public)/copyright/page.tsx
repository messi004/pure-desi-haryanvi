export default function CopyrightPage() {
    return (
        <div className="flex flex-col min-h-screen bg-black py-24">
            <div className="max-w-3xl mx-auto px-4 w-full">
                <h1 className="text-4xl font-heading font-bold mb-8 text-yellow-500">Copyright Disclaimer</h1>

                <div className="prose prose-invert prose-yellow max-w-none text-gray-300 space-y-6">
                    <p><strong>Last Updated: {new Date().getFullYear()}</strong></p>

                    <p>All content, including music, videos, text, graphics, and logos on this website, is the property of Pure Desi Haryanvi unless otherwise specifically stated.</p>

                    <p>Unauthorized reproduction, distribution, broadcast, or use of any content in any form is strictly prohibited and protected under international copyright laws and treaties.</p>

                    <h2 className="text-2xl font-bold mt-8 text-white">Artist Rights</h2>
                    <p>Artists retain rights to their intellectual property as specifically outlined in the individual agreements signed during the publishing or production process. The display of their work on this website is authorized for promotional and portfolio purposes.</p>

                    <h2 className="text-2xl font-bold mt-8 text-white">Content ID & Copyright Claims</h2>
                    <p>Pure Desi Haryanvi strictly manages and enforces copyright protection for our affiliated artists through digital platforms including YouTube Content ID. Any unauthorized re-uploading of our protected catalog will result in automatic copyright claims or strikes.</p>

                    <p>If you believe there is a copyright infringement of your work on our website, please contact us immediately at puredesimusic07@gmail.com</p>
                </div>
            </div>
        </div>
    );
}
