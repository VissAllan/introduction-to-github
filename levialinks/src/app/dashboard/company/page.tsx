export default function CompanyDashboardPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">Dashboard Entreprise</h1>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="card md:col-span-2">
					<h3 className="font-medium mb-2">Offres publiées</h3>
					<p className="text-muted text-sm">5 offres actives, 12 candidatures reçues.</p>
				</div>
				<div className="card">
					<h3 className="font-medium mb-2">Collaborations</h3>
					<p className="text-muted text-sm">1 projet CollabNet en cours.</p>
				</div>
			</div>
		</div>
	);
}