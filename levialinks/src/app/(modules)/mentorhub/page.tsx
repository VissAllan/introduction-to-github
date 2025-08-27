export default function MentorHubPage() {
	return (
		<div className="space-y-4">
			<h1 className="text-xl font-semibold">MentorHub</h1>
			<p className="text-muted">Parrainage entre étudiants de différents niveaux. Trouvez un mentor ou devenez-en un.</p>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div className="card">
					<h3 className="font-medium">Je cherche un mentor</h3>
					<button className="mt-2 px-3 py-2 rounded-md bg-brand text-white">Créer une demande</button>
				</div>
				<div className="card">
					<h3 className="font-medium">Je deviens mentor</h3>
					<button className="mt-2 px-3 py-2 rounded-md bg-brand text-white">Publier mes compétences</button>
				</div>
			</div>
		</div>
	);
}