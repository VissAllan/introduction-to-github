export default function LoginPage() {
	return (
		<div className="max-w-md mx-auto card">
			<h1 className="text-xl font-semibold mb-2">Connexion</h1>
			<form className="space-y-3">
				<input type="email" placeholder="Email" className="w-full px-3 py-2 border rounded-md" />
				<input type="password" placeholder="Mot de passe" className="w-full px-3 py-2 border rounded-md" />
				<button className="w-full px-3 py-2 rounded-md bg-brand text-white">Se connecter</button>
			</form>
		</div>
	);
}