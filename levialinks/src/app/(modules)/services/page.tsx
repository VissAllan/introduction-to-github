export default function ServicesPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">Services (Marketplace & Freelance)</h1>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div className="space-y-3">
					<h2 className="font-semibold">Marketplace</h2>
					{Array.from({ length: 4 }).map((_, i) => (
						<div className="card" key={i}>
							<h3 className="font-medium">Annonce {i + 1}</h3>
							<p className="text-muted text-sm">Livre/matériel à vendre...</p>
						</div>
					))}
				</div>
				<div className="space-y-3">
					<h2 className="font-semibold">Freelance</h2>
					{Array.from({ length: 4 }).map((_, i) => (
						<div className="card" key={i}>
							<h3 className="font-medium">Mission {i + 1}</h3>
							<p className="text-muted text-sm">Brief rapide de la mission...</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}