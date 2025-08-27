export default function CollabNetPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">CollabNet</h1>
			<p className="text-muted">Projets collaboratifs entre étudiants, chercheurs et entreprises.</p>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="md:col-span-2 space-y-3">
					{Array.from({ length: 5 }).map((_, i) => (
						<div className="card" key={i}>
							<h3 className="font-medium">Projet {i + 1}</h3>
							<p className="text-muted text-sm">Description courte du projet...</p>
						</div>
					))}
				</div>
				<div className="space-y-3">
					<div className="card">
						<h3 className="font-medium">Tableau Kanban</h3>
						<button className="mt-2 px-3 py-2 rounded-md bg-brand text-white">Ouvrir</button>
					</div>
					<div className="card">
						<h3 className="font-medium">Visioconférence</h3>
						<button className="mt-2 px-3 py-2 rounded-md bg-brand text-white">Entrer</button>
					</div>
				</div>
			</div>
		</div>
	);
}