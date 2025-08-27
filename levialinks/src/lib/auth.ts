import { PrismaAdapter } from "@auth/prisma-adapter";
import type { NextAuthOptions, Session } from "next-auth";
import type { JWT } from "next-auth/jwt";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

function hasId(u: unknown): u is { id: string } {
	return typeof u === "object" && u !== null && "id" in u && typeof (u as { id?: unknown }).id === "string";
}

export const authConfig: NextAuthOptions = {
	adapter: PrismaAdapter(prisma),
	providers: [
		Credentials({
			name: "Credentials",
			credentials: {
				email: { label: "Email", type: "email" },
				password: { label: "Password", type: "password" },
			},
			async authorize(credentials) {
				if (!credentials?.email || !credentials?.password) return null;
				const user = await prisma.user.findUnique({ where: { email: credentials.email }, include: { profile: true } });
				if (!user) return null;
				const ok = await bcrypt.compare(credentials.password, user.passwordHash);
				if (!ok) return null;
				return { id: user.id, email: user.email, name: user.profile?.fullName ?? user.email };
			},
		}),
	],
	secret: process.env.NEXTAUTH_SECRET,
	session: { strategy: "jwt" },
	callbacks: {
		async jwt({ token, user }) {
			if (hasId(user)) {
				(token as JWT & { userId?: string }).userId = user.id;
			}
			return token as JWT;
		},
		async session({ session, token }) {
			const s = session as Session & { userId?: string };
			const t = token as JWT & { userId?: string };
			if (t.userId) s.userId = t.userId;
			return s;
		},
	},
};