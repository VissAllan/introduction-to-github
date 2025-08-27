import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
	const threads = await prisma.forumThread.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
	return NextResponse.json(threads);
}

export async function POST(req: Request) {
	try {
		const body = await req.json();
		const { title, body: content, authorId } = body ?? {};
		if (!title || !content || !authorId) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
		const thread = await prisma.forumThread.create({ data: { title, body: content, authorId } });
		return NextResponse.json(thread, { status: 201 });
	} catch {
		return NextResponse.json({ error: "Server error" }, { status: 500 });
	}
}