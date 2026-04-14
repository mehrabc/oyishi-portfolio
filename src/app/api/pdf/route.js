import { NextResponse } from "next/server";

const rateLimit = new Map();

const LIMIT = 8; // 8 requests
const WINDOW = 30 * 60 * 1000; // 30 minutes

export async function POST(request) {
    const ip =
        request.headers.get("x-forwarded-for") ||
        request.headers.get("x-real-ip") ||
        "unknown";

    const now = Date.now();

    if (!rateLimit.has(ip)) {
        rateLimit.set(ip, { count: 1, start: now });
    } else {
        const data = rateLimit.get(ip);

        if (now - data.start > WINDOW) {
            rateLimit.set(ip, { count: 1, start: now });
        } else {
            data.count++;

            if (data.count > LIMIT) {
                return NextResponse.json(
                    { error: "Too many requests. Please try again later." },
                    { status: 429 }
                );
            }
        }
    }

    const pdfUrl = process.env.PDF_URL;

    try {
        const response = await fetch(pdfUrl);

        if (!response) throw new Error("Failed to fetch PDF");

        const pdfBuffer = await response.arrayBuffer();

        return new NextResponse(Buffer.from(pdfBuffer), {
            status: 200,
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition":
                    'attachment; filename="Anika Alam Oyishi_UXUI.pdf"',
            },
        });
    } catch (error) {
        console.error("Download error:", error);
        return NextResponse.json(
            { error: "Failed to download PDF" },
            { status: 500 }
        );
    }
}