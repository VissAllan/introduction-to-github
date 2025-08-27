export default function RegisterPage() {
	return (
		<div className="max-w-md mx-auto card">
			<h1 className="text-xl font-semibold mb-2">Inscription</h1>
			<form className="space-y-3">
				<input placeholder="Nom complet" className="w-full px-3 py-2 border rounded-md" />
				<input placeholder="Université" className="w-full px-3 py-2 border rounded-md" />
				<select className="w-full px-3 py-2 border rounded-md">
					<option>Niveau d&#39;études</option>
					<option>Licence</option>
					<option>Master</option>
					<option>Doctorat</option>
				</select>
				<input type="email" placeholder="Email" className="w-full px-3 py-2 border rounded-md" />
				<input type="password" placeholder="Mot de passe" className="w-full px-3 py-2 border rounded-md" />
				<button className="w-full px-3 py-2 rounded-md bg-brand text-white">Créer un compte</button>
			</form>
		</div>
	);
}