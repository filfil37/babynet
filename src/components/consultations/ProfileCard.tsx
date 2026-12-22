import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getCurrentUser, type User } from "../../data/auth";
import LoginPrompt from "../LoginPrompt";

type ProfileProps = {
	id: string;
	name: string;
	info: string;
	profilePhoto?: string;
};

export default function ProfileCard({ id, name, info, profilePhoto }: ProfileProps) {
	const [user, setUser] = useState<User | null>(null);
	const [loginMessage, setLoginMessage] = useState("");
	const navigate = useNavigate();

	useEffect(() => {
		async function loadPage() {
			const currentUser = await getCurrentUser();
			setUser(currentUser);
		}
		loadPage();
	}, []);

	return (
		<div className="flex flex-col rounded-2xl border border-community-border bg-white p-4">
			<div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-community-light">
				<img src={profilePhoto ?? "/no_image.png"} alt={name} className="h-full w-full object-cover" />
			</div>

			<h3 className="mt-3 text-lg font-semibold text-community-text">{name}</h3>
			<p className="mt-1 flex-1 text-sm leading-relaxed text-community-body">{info}</p>

			<button
				onClick={() => user !== null ? navigate("/consultations/" + id) : setLoginMessage("Log in to book a consultation")}
				className="mt-5 cursor-pointer rounded-[10px] bg-community-primary px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-community-primary-hover"
			>Check availability</button>

			{loginMessage !== "" && <LoginPrompt message={loginMessage} onClose={() => setLoginMessage("")} />}
		</div>
	);
}
