import Link from "next/link";

const sections = [
	{ href: "/news", label: "Actualités" },
	{ href: "/forum", label: "Forum" },
	{ href: "/mentorhub", label: "MentorHub" },
	{ href: "/career", label: "Carrière" },
	{ href: "/services", label: "Services" },
	{ href: "/collabnet", label: "CollabNet" },
	{ href: "/unicours", label: "UniCours" },
];

export function SideNav() {
	return (
		<aside className="hidden md:block w-64 shrink-0">
			<div className="sticky top-16 space-y-2">
				{sections.map((s) => (
					<Link key={s.href} href={s.href} className="block px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-900 text-sm">
						{s.label}
					</Link>
				))}
			</div>
		</aside>
	);
}