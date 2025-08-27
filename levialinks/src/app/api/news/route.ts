import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
	const items = await prisma.newsItem.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
	return NextResponse.json(items);
}

export async function POST(req: Request) {
	try {
		const body = await req.json();
		const { title, summary, content, category, authorId } = body ?? {};
		if (!title || !summary || !content || !authorId) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
		const item = await prisma.newsItem.create({ data: { title, summary, content, category: category ?? "Divers", authorId } });
		return NextResponse.json(item, { status: 201 });
	} catch {
		return NextResponse.json({ error: "Server error" }, { status: 500 });
	}
}