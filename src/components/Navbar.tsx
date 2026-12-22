import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { Menu, X } from "lucide-react";
import { getCurrentUser, logOut, type User } from "../data/auth";
import { supabase } from "../lib/supabase";

const links = [
	{ to: "/recipes", label: "Recipes" },
	{ to: "/community", label: "Community" },
	{ to: "/consultations", label: "Consultations" },
];

// Active tab gets a soft pill; the rest stay quiet until hovered.
function tabClass({ isActive }: { isActive: boolean }) {
	return ("rounded-lg px-3 py-2 text-[15px] font-medium transition-colors " +
		(isActive ? "bg-white/20 text-white" : "text-white/85 hover:bg-white/10 hover:text-white"));
}

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [user, setUser] = useState<User | null>(null);
	const  navigate = useNavigate();

	useEffect(() => {
		async function load() {
			try {
				setUser(await getCurrentUser());
			} catch {
				setUser(null);
			}
		}
    	load();

		const { data } = supabase.auth.onAuthStateChange(() => {
			load();
		});
    	return () => data.subscription.unsubscribe();
	}, []);

	return (
		<nav className="sticky top-0 z-40 bg-community-primary text-white shadow-sm">
			<div className="flex items-center justify-between px-4 py-2.5 sm:px-6">
				<Link to="/" className="flex items-center gap-2 text-lg font-bold">
					<img src="/heart.png" className="h-6 w-6" alt="" />
					BabyNet
				</Link>

				<div className="hidden items-center gap-1 sm:flex">
					{links.map((link) => (
						<NavLink key={link.to} to={link.to} className={tabClass}>{link.label}</NavLink>
					))}

					{user === null ? (
						<Link to="/login" className="ml-3 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-community-primary hover:bg-community-light"
						>Log In</Link>
					) : (
						<button onClick={async function() {await logOut(); navigate("/")}} 
							className="cursor-pointer rounded-lg border border-white/60 px-4 py-2 ml-2 text-sm text-white hover:bg-white/10"
						>Log Out</button>
					)}
				</div>


				<button onClick={() => setIsOpen(!isOpen)}
					aria-expanded={isOpen} aria-label={isOpen ? "Close menu" : "Open menu"}
					className="cursor-pointer rounded-lg p-2 hover:bg-white/10 sm:hidden"
				>{isOpen ? <X size={22} /> : <Menu size={22} />}</button>
			</div>

			{isOpen && (
				<div className="border-t border-white/15 px-4 pb-4 pt-2 sm:hidden">
					<div className="flex flex-col gap-1">
						{links.map((link) => (
							<NavLink key={link.to} to={link.to} className={tabClass} onClick={() => setIsOpen(false)}>{link.label}</NavLink>
						))}

						{user === null ? (
							<Link to="/login" onClick={() => setIsOpen(false)}
								className="mt-2 rounded-lg bg-white px-4 py-2.5 text-center text-sm font-semibold text-community-primary hover:bg-community-light"
							>Log In</Link>
						) : (
							<button onClick={async function() {await logOut(); setIsOpen(false); navigate("/")}} 
								className="cursor-pointer rounded-lg border border-white/60 px-4 py-2 mt-2 text-sm text-white hover:bg-white/10"
							>Log Out</button>
						)}
					</div>
				</div>
			)}
		</nav>
	);
}
