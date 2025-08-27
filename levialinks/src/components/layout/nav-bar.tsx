"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const links = [
	{ href: "/", label: "Accueil" },
	{ href: "/news", label: "Actualités" },
	{ href: "/forum", label: "Forum" },
	{ href: "/mentorhub", label: "MentorHub" },
	{ href: "/career", label: "Carrière" },
	{ href: "/services", label: "Services" },
	{ href: "/collabnet", label: "CollabNet" },
	{ href: "/unicours", label: "UniCours" },
];

export function NavBar() {
	const pathname = usePathname();

	return (
		<header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/90 backdrop-blur dark:bg-gray-950/80 dark:border-gray-900">
			<div className="container-responsive h-14 flex items-center gap-4">
				<Link href="/" className="flex items-center gap-2 font-semibold">
					<span className="inline-block h-8 w-8 rounded-lg bg-brand text-white grid place-items-center">L</span>
					<span className="hidden sm:inline">Levialinks</span>
				</Link>

				<div className="flex-1 hidden md:flex">
					<input
						type="search"
						placeholder="Rechercher..."
						className="w-full max-w-md rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 dark:bg-gray-900 dark:border-gray-800"
					/>
				</div>

				<nav className="ml-auto hidden lg:flex items-center gap-3">
					{links.map((l) => (
						<Link
							key={l.href}
							href={l.href}
							className={`px-3 py-2 rounded-md text-sm font-medium ${pathname === l.href ? "bg-gray-100 dark:bg-gray-900" : "hover:bg-gray-100 dark:hover:bg-gray-900"}`}
						>
							{l.label}
						</Link>
					))}
				</nav>

				<div className="flex items-center gap-2">
					<Link href="/auth/login" className="text-sm px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-900">Se connecter</Link>
					<Link href="/auth/register" className="text-sm px-3 py-2 rounded-md bg-brand text-white">S&#39;inscrire</Link>
				</div>
			</div>
		</header>
	);
}