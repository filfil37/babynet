import { Link } from "react-router";

export default function Navbar() {
    return <nav className="flex justify-between p-1 border-b border-amber-900 shadow text-amber-950 font-semibold bg-mauve-100">
        <Link to="/" className=" p-3 text-lg"><img src="heart.png" className="w-5 h-5 inline-block mx-2"/>BabyNet</Link>
        <div className="flex flex-col sm:flex-row">
            <Link to="/recipes" className="m-1 p-2 rounded hover:underline">Recipes</Link>
            <Link to="/community" className="m-1 p-2 rounded hover:underline">Community</Link>
            <Link to="/consultations" className="m-1 p-2 rounded hover:underline">Consultations</Link>
            <Link to="/login" className="inline-block my-1 mx-4 py-2 px-4 border rounded bg-amber-900 hover:bg-amber-950 text-mauve-50 font-semibold">Log In</Link>
        </div>
    </nav>
}