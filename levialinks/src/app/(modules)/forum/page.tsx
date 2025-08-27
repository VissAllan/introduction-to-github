export default function ForumPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">Forum</h1>
			<div className="flex gap-2">
				<input placeholder="Rechercher un sujet" className="px-3 py-2 border rounded-md" />
				<button className="px-3 py-2 rounded-md bg-brand text-white">Nouveau post</button>
			</div>
			<div className="grid grid-cols-1 gap-3">
				{Array.from({ length: 5 }).map((_, i) => (
					<div className="card" key={i}>
						<h3 className="font-medium">Sujet de discussion {i + 1}</h3>
						<p className="text-muted text-sm">Aperçu du contenu du post...</p>
					</div>
				))}
			</div>
		</div>
	);
}