import { useEffect, useState } from "react";
import { Menu, UserRound, X } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import Logo from "./Logo";
import { getCurrentUser, logOut, type User } from "../data/auth";
import { supabase } from "../lib/supabase";

const links = [
  { to: "/", label: "Home" },
  { to: "/recipes", label: "Recipes" },
  { to: "/community", label: "Community" },
  { to: "/consultations", label: "Consultations" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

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

  async function handleLogOut() {
    await logOut();
    setMenuOpen(false);
    navigate("/");
  }

  return (
    <header
      className={
        "border-b border-community-border bg-community-background font-community" +
        (pathname === "/" ? " sticky top-0 z-50" : "")
      }
    >
      <nav
        aria-label="Main"
        className="mx-auto grid h-[70px] max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:h-[76px]"
      >
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 cursor-pointer items-center justify-center justify-self-start rounded-lg text-community-text lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <div className="justify-self-center lg:justify-self-start">
          <Logo />
        </div>

        <div className="hidden gap-8 lg:flex xl:gap-12">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-community-primary py-1.5 text-base font-semibold text-community-primary"
                  : "border-b-2 border-transparent py-1.5 text-base font-medium text-community-text hover:text-community-primary"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {user === null ? (
          <Link
            to="/login"
            className="flex h-10 items-center justify-self-end rounded-lg bg-community-primary px-4 text-[15px] font-semibold text-white hover:bg-community-primary-hover lg:px-6 lg:text-base"
          >
            Log in
          </Link>
        ) : (
          <div className="flex items-center justify-self-end gap-2 rounded-full border border-community-border bg-white py-1 pl-1 pr-1 lg:pr-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pastel-blue text-community-primary">
              <span>{user.name.charAt(0).toUpperCase()}</span>
            </span>
            <span className="hidden max-w-[140px] truncate text-[15px] font-medium text-community-text lg:block">
              {user.name}
            </span>
            <button
              onClick={handleLogOut}
              className="flex h-8 cursor-pointer items-center rounded-full px-3 text-[14px] font-semibold text-community-primary hover:bg-community-light"
            >
              Log out
            </button>
          </div>
        )}
      </nav>

      {menuOpen && (
        <div className="flex flex-col border-t border-community-border px-4 py-2 sm:px-6 lg:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "rounded-lg bg-community-light px-3 py-3 font-semibold text-community-primary"
                  : "rounded-lg px-3 py-3 font-medium text-community-text"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
