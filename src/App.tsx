import { Route, Routes } from "react-router";
import Consultations from "./pages/Consultations";

function App() {

	return (
	<>
    	<Routes>
			<Route path="/" />
			<Route path="/recipes" />
			<Route path="/community" />
			<Route path="/consultations" element={<Consultations/>} />
			<Route path="/login" />
    	</Routes>
    </>
  	)
}

export default App
