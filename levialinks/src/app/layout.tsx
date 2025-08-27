import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { NavBar } from "@/components/layout/nav-bar";
import { SideNav } from "@/components/layout/side-nav";

export const metadata: Metadata = {
	title: "Levialinks",
	description: "Plateforme collaborative pour étudiants, professeurs et entreprises.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="fr" suppressHydrationWarning>
			<body className="min-h-screen bg-gray-50 dark:bg-black">
				<ThemeProvider>
					<NavBar />
					<div className="container-responsive flex gap-6 pt-6">
						<SideNav />
						<main className="flex-1 min-w-0 space-y-6">{children}</main>
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}