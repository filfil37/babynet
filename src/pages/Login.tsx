import { useState, type SubmitEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { HeartHandshake } from "lucide-react";
import { logIn, signUp } from "../data/auth";

type Mode = "login" | "signup";

const inputStyle =
  "h-11 w-full rounded-[10px] border border-community-border bg-white px-3 text-[15px] outline-none placeholder:text-community-muted focus:border-community-primary";

export default function Login() {
	const navigate = useNavigate();
	const location = useLocation();

	const initialMode : Mode = (location.state?.mode === "signup") ? "signup" : "login";

	const [mode, setMode] = useState<Mode>(initialMode);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errorMessage, setErrorMessage] = useState("");
	const [infoMessage, setInfoMessage] = useState("");
	const [isSaving, setIsSaving] = useState(false);


	function switchMode(next: Mode) {
		setMode(next);
		setErrorMessage("");
		setInfoMessage("");
	}

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		setErrorMessage("");
		setInfoMessage("");

		if (mode === "signup" && name.trim() === "") {
			setErrorMessage("Name cannot be empty.");
			return;
		}
		if (password.length < 6) {
			setErrorMessage("The password needs at least 6 characters.");
			return;
		}

		setIsSaving(true);
		try {
			if (mode === "login") {
				await logIn(email.trim(), password);
				navigate("/recipes");
				return;
			}

			const data = await signUp(name.trim(), email.trim(), password);
if (data.session !== null) {
// Email confirmation is off: the account is ready right away.
navigate("/recipes");
return;
}
// Email confirmation is on: wait for the click in the inbox.
setInfoMessage("Almost there! We sent a confirmation link to " + email.trim() + ". Click it, then log in.");
setPassword("");
		} catch (e) {
			setErrorMessage(e instanceof Error ? e.message : "");
		}
		setIsSaving(false);
	}

	return (
		<div className="flex min-h-screen items-center justify-center bg-community-background px-4 py-10 font-community text-community-text">
			<div className="w-full max-w-md">
				<div className="rounded-2xl border border-community-border bg-white p-6 sm:p-8">
					<div className="flex flex-col items-center text-center">
						<div className="flex h-12 w-12 items-center justify-center rounded-full bg-community-light text-community-primary">
							<HeartHandshake size={24} strokeWidth={1.8} />
						</div>
						<h1 className="mt-3 text-xl font-bold">Welcome to BabyNet</h1>
						<p className="mt-1 text-sm text-community-muted">
							{mode === "login"
							? "Log in to join the community and book consultations."
							: "Create an account to join the community and book consultations."}
						</p>
					</div>

					<div className="mt-5 grid grid-cols-2 gap-1 rounded-[10px] bg-community-background p-1">
						<button onClick={() => switchMode("login")}
							className={"h-9 cursor-pointer rounded-lg text-sm font-semibold " +
								(mode === "login"
								? "bg-white text-community-text shadow-sm"
								: "text-community-muted hover:text-community-text")
							}
						>Log in</button>

						<button onClick={() => switchMode("signup")}
							className={"h-9 cursor-pointer rounded-lg text-sm font-semibold " +
								(mode === "signup"
								? "bg-white text-community-text shadow-sm"
								: "text-community-muted hover:text-community-text")
							}
						>Sign up</button>
					</div>

					<form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
						{mode === "signup" && (
							<>
								<label htmlFor="name" className="flex flex-col gap-1.5" />
								<span className="text-sm font-medium">Your name</span>
								<input type="text" id="name" value={name} 
									onChange={(e) => {setName(e.target.value); setErrorMessage("");} }
									placeholder="e.g. Jane Doe" autoComplete="name" className={inputStyle} />
							</>
						)}

						<label htmlFor="email" className="flex flex-col gap-1.5" />
						<span className="text-sm font-medium">Email</span>
						<input type="email" id="email" value={email}
							onChange={(e) => {setEmail(e.target.value); setErrorMessage("");} }
							placeholder="you@example.com" autoComplete="email" required className={inputStyle} />

						<label htmlFor="password" className="flex flex-col gap-1.5" />
						<span className="text-sm font-medium">Password</span>
						<input type="password" id="password" value={password}
							onChange={(e) => {setPassword(e.target.value); setErrorMessage("");} }
							placeholder={mode === "signup" ? "At least 6 characters" : "Your password"}
							autoComplete={mode === "signup" ? "new-password" : "current-password"}
							required className={inputStyle} />

						{errorMessage !== "" && (
							<p className="rounded-lg bg-rose-50 px-4 py-2.5 text-sm text-rose-700">{errorMessage}</p>
						)}

						{infoMessage !== "" && (
							<p className="rounded-lg bg-pastel-yellow px-4 py-2.5 text-sm text-[#7a5a0d]">{infoMessage}</p>
						)}

						<button type="submit" disabled={isSaving}
							className="mt-1 h-12 cursor-pointer rounded-[10px] bg-community-primary text-[15px] font-semibold 
								text-white hover:bg-community-primary-hover disabled:cursor-wait disabled:opacity-70"
						> {isSaving ? "One moment..." : mode === "login" ? "Log in" : "Sign up"}</button>
					</form>
				</div>

				<p className="mt-4 text-center text-sm text-community-muted">
					<Link to="/recipes" className="font-medium text-community-primary hover:underline">Browse</Link>{" "}without an account first.
				</p>
			</div>
		</div>
	);
}
