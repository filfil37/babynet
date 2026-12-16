import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Consultations from "./pages/Consultations";

function App() {

	return (
	  <>
		  <Navbar />
    	<Routes>
        <Route path="/" />
        <Route path="/recipes" />
        <Route path="/community" />
        <Route path="/consultations" element={<Consultations />} />
        <Route path="/login" />
    	</Routes>
    </>
  	)
}

export default App