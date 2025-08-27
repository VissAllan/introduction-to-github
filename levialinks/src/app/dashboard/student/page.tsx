export default function StudentDashboardPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">Dashboard Étudiant</h1>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="card md:col-span-2">
					<h3 className="font-medium mb-2">Fil d&#39;actualité personnalisé</h3>
					<p className="text-muted text-sm">Articles, cours et projets recommandés.</p>
				</div>
				<div className="card">
					<h3 className="font-medium mb-2">Mentorat</h3>
					<p className="text-muted text-sm">1 session à planifier cette semaine.</p>
				</div>
			</div>
		</div>
	);
}