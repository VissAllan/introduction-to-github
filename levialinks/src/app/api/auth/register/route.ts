import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
	try {
		const body = await req.json();
		const { fullName, university, studyLevel, email, password } = body ?? {};
		if (!fullName || !email || !password) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
		const existing = await prisma.user.findUnique({ where: { email } });
		if (existing) return NextResponse.json({ error: "Email already used" }, { status: 409 });
		const passwordHash = await bcrypt.hash(password, 10);
		const user = await prisma.user.create({
			data: {
				email,
				passwordHash,
				profile: {
					create: { fullName, university, studyLevel },
				},
			},
			include: { profile: true },
		});
		return NextResponse.json({ id: user.id, email: user.email });
	} catch {
		return NextResponse.json({ error: "Server error" }, { status: 500 });
	}
}