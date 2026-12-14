import { Route, Routes } from "react-router"

function App() {

	return (
	<>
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
