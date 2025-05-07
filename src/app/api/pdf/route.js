import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { NextResponse } from 'next/server';

//Creating a rate limiter
const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(5, "1800s"),
});

export async function POST(request) {
    console.log("Consoling IP 1:", request.headers.get("x-forwarded-for")?.split(',')[0]?.trim());
    console.log("Consoling IP 2:", request.ip);
    const identifier = request.headers.get("x-forwarded-for")?.split(',')[0]?.trim() || "unknown";
    const success = await ratelimit.limit(identifier);

    if (!success) {
        return NextResponse.json(
            { error: 'Too many requests. Please try again later.' },
            { status: 429 }
        );
    }
    const pdfUrl = process.env.PDF_URL;

    try {
        const response = await fetch(pdfUrl);

        if (!response) throw new Error('Failed to fetch PDF');

        // res.setHeader('Content-Type', 'application/pdf');
        // res.setHeader('Content-Disposition', 'attachment; filename="Anika-Alam-Oyishi-CV.pdf');

        const pdfBuffer = await response.arrayBuffer();
        return new NextResponse(Buffer.from(pdfBuffer), {
            status: 200,
            headers: new Headers({
                'Content-Type': 'application/pdf',
                'Content-Disposition': 'attachment; filename="Anika-Alam-Oyishi-CV.pdf"',
            }),
        });
    } catch (error) {
        console.error('Download error:', error);
        return NextResponse.json(
            { error: 'Failed to download PDF' },
            { status: 500 }
        );
    }
}
