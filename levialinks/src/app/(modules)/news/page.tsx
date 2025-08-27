export default function NewsPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">Actualités</h1>
			<div className="flex gap-2">
				<input placeholder="Mots-clés" className="px-3 py-2 border rounded-md" />
				<select className="px-3 py-2 border rounded-md">
					<option>Tout</option>
					<option>Académique</option>
					<option>Professionnel</option>
					<option>Événements</option>
				</select>
			</div>
			<div className="grid grid-cols-1 gap-3">
				{Array.from({ length: 5 }).map((_, i) => (
					<div className="card" key={i}>
						<h3 className="font-medium">Titre d&#39;article {i + 1}</h3>
						<p className="text-muted text-sm">Résumé court de l&#39;actualité...</p>
					</div>
				))}
			</div>
		</div>
	);
}