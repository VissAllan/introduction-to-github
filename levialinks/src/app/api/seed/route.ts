import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST() {
	const email = "demo@student.com";
	let user = await prisma.user.findUnique({ where: { email }, include: { profile: true } });
	if (!user) {
		user = await prisma.user.create({
			data: {
				email,
				passwordHash: await bcrypt.hash("demo1234", 10),
				profile: { create: { fullName: "Demo Étudiant", university: "Uni Demo", studyLevel: "Master" } },
			},
			include: { profile: true },
		});
	}
	await prisma.newsItem.createMany({
		data: [
			{ title: "Bienvenue sur Levialinks", summary: "Intro", content: "Contenu d'introduction", category: "Académique", authorId: user.id },
			{ title: "Événement: Job Fair", summary: "Job Fair", content: "Détails de l'événement", category: "Événements", authorId: user.id },
		],
	});
	await prisma.forumThread.create({ data: { title: "Conseils pour mémoire IA", body: "Partagez vos conseils.", authorId: user.id } });
	return NextResponse.json({ ok: true, user: { id: user.id, email: user.email } });
}