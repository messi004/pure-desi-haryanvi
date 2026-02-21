import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, phone, email, socialLinks, demoLink } = body;

        if (!name || !phone || !email || !demoLink) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const submission = await prisma.submission.create({
            data: {
                name,
                phone,
                email,
                socialLinks: socialLinks || null,
                demoLink,
                status: 'Pending',
            },
        });

        return NextResponse.json({ success: true, submission }, { status: 201 });
    } catch (error) {
        console.error('Error submitting demo:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
