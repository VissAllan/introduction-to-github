export default function UniCoursPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">UniCours</h1>
			<div className="flex gap-2">
				<input placeholder="Mots-clés, programme..." className="px-3 py-2 border rounded-md" />
				<select className="px-3 py-2 border rounded-md">
					<option>Toutes universités</option>
					<option>Université A</option>
					<option>Université B</option>
				</select>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
				{Array.from({ length: 6 }).map((_, i) => (
					<div className="card" key={i}>
						<h3 className="font-medium">Cours {i + 1}</h3>
						<p className="text-muted text-sm">Contenu certifié: PDF, vidéos, quiz.</p>
					</div>
				))}
			</div>
		</div>
	);
}