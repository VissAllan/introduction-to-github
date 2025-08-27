export default function ProfessorDashboardPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">Dashboard Professeur</h1>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="card md:col-span-2">
					<h3 className="font-medium mb-2">Soumissions UniCours à modérer</h3>
					<p className="text-muted text-sm">3 nouveaux contenus en attente.</p>
				</div>
				<div className="card">
					<h3 className="font-medium mb-2">Parrainage</h3>
					<p className="text-muted text-sm">2 nouvelles demandes de mentorat.</p>
				</div>
			</div>
		</div>
	);
}