import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
	const { pathname } = req.nextUrl;
	if (!pathname.startsWith("/dashboard")) return NextResponse.next();
	const hasSession = req.cookies.get("next-auth.session-token") || req.cookies.get("__Secure-next-auth.session-token") || req.cookies.get("next-auth.session-token.0");
	if (!hasSession) {
		const url = new URL("/auth/login", req.url);
		url.searchParams.set("callbackUrl", pathname);
		return NextResponse.redirect(url);
	}
	return NextResponse.next();
}

export const config = {
	matcher: ["/dashboard/:path*"],
};