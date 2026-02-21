# Pure Desi Haryanvi

Pure Desi Haryanvi is a professional music production studio and publishing platform dedicated to creating and promoting original Desi and Haryanvi music. 

This repository contains the full source code for the public-facing website and the secure administrative dashboard built to manage studio bookings, demo submissions, and new music releases.

## 🚀 Key Features

### Public Website
- **Modern & Responsive Design:** Built with Next.js and Tailwind CSS with a dark, premium aesthetic.
- **Music Releases:** Display a catalog of released tracks, including album art, artist names, and direct links to Spotify, Apple Music, and YouTube.
- **Studio Services:** Information on audio production, mixing, mastering, and video production services.
- **Demo Submissions:** A dedicated portal for upcoming artists to send their demos directly to the studio.
- **Contact Integration:** Easy-to-use forms for general inquiries and studio bookings.

### Admin Dashboard (Protected by NextAuth.js)
- **Manage Releases:** Add, edit, and feature new music releases. Upload cover images directly, which are stored securely in the database.
- **Review Submissions:** Track and review song submissions from aspiring artists.
- **Handle Inquiries:** View and manage messages from the contact forms.
- **Secure Settings:** Admins can securely change their login credentials (email and `bcrypt`-hashed passwords) in the account settings.

## 💻 Tech Stack

- **Framework:** [Next.js 15+](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Database:** PostgreSQL (Hosted on [Neon](https://neon.tech/))
- **ORM:** [Prisma](https://www.prisma.io/)
- **Authentication:** [NextAuth.js](https://next-auth.js.org/)
- **Icons:** [Lucide React](https://lucide.dev/) & [react-icons](https://react-icons.github.io/react-icons/)

## 🛠️ Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed along with `npm`, `yarn`, or `pnpm`. You also need a PostgreSQL database.

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Set up your environment variables. Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://user:password@host:port/database"
NEXTAUTH_SECRET="your_secure_random_string"
NEXTAUTH_URL="http://localhost:3000"
```

3. Initialize the Prisma database schema:
```bash
npx prisma generate
npx prisma db push
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## 🛡️ Default Admin Credentials

When the database is empty, logging in with the following default credentials will automatically create the initial Super Admin account:

- **Email:** `admin@puredesiharyanavi.com`
- **Password:** `admin123`

*Note: It is highly recommended to change these credentials via the Admin Settings page immediately after your first login.*

## 📄 License & Copyright

&copy; Pure Desi Haryanvi. All rights reserved. 
Content ID and copyright protection are strictly enforced for our affiliated artists. Unauthorized re-uploading of the protected catalog is strictly prohibited.

---

<p align="center">
  
  <br/>
  <sub>Design & Development by <a href="https://messidev.vercel.app/">Messi</a></sub>
</p>