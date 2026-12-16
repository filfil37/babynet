import { Route, Routes } from "react-router";
import Consultations from "./pages/Consultations";
import Booking from "./pages/Booking";

function App() {

	return (
	<>
    	<Routes>
			<Route path="/" />
			<Route path="/recipes" />
			<Route path="/community" />
			<Route path="/consultations" element={<Consultations />} />
			<Route path="/consultations/:id" element={<Booking />} />
			<Route path="/login" />
    	</Routes>
    </>
  	)
}

export default App
