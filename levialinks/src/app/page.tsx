export default function HomePage() {
	return (
		<div className="space-y-6">
			<section className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="card">
					<h2 className="font-semibold mb-2">Espace Étudiant</h2>
					<p className="text-muted mb-4">Dashboard: activités, recommandations, mentorat, cours et projets.</p>
					<a href="/dashboard/student" className="text-brand">Accéder</a>
				</div>
				<div className="card">
					<h2 className="font-semibold mb-2">Espace Professeur</h2>
					<p className="text-muted mb-4">Dashboard: parrainage, publications, UniCours et modération.</p>
					<a href="/dashboard/professor" className="text-brand">Accéder</a>
				</div>
				<div className="card">
					<h2 className="font-semibold mb-2">Espace Entreprise</h2>
					<p className="text-muted mb-4">Dashboard: offres, collaborations, freelances et événements.</p>
					<a href="/dashboard/company" className="text-brand">Accéder</a>
				</div>
			</section>

			<section className="card">
				<h2 className="font-semibold mb-2">Flux rapide</h2>
				<p className="text-muted">Accédez aux modules clés depuis la barre supérieure, ou utilisez les liens rapides.</p>
			</section>
		</div>
	);
}