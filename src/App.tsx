import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";

function App() {

	return (
	<>
		<Navbar />
    	<Routes>
			<Route path="/" />
			<Route path="/recipes" />
			<Route path="/community" />
			<Route path="/consultations" />
			<Route path="/login" />
    	</Routes>
    </>
  	)
}

export default App