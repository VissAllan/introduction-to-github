export default function CareerPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">Carrière</h1>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="md:col-span-2 space-y-3">
					{Array.from({ length: 6 }).map((_, i) => (
						<div className="card" key={i}>
							<h3 className="font-medium">Offre {i + 1} - Stage/Emploi</h3>
							<p className="text-muted text-sm">Détails rapides de l&#39;offre...</p>
						</div>
					))}
				</div>
				<div className="space-y-3">
					<div className="card">
						<h3 className="font-medium">Générateur de CV</h3>
						<button className="mt-2 px-3 py-2 rounded-md bg-brand text-white">Créer/Importer</button>
					</div>
					<div className="card">
						<h3 className="font-medium">Simulateur d&#39;entretien</h3>
						<button className="mt-2 px-3 py-2 rounded-md bg-brand text-white">Démarrer</button>
					</div>
				</div>
			</div>
		</div>
	);
}