import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Consultations from "./pages/Consultations";
import Community from "./pages/Community";
import PostDetails from "./pages/PostDetails";
import PostForm from "./pages/PostForm";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Recipes from "./pages/Recipes";
import RecipeDetails from "./pages/RecipeDetails";
import RecipeForm from "./pages/RecipeForm";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/new" element={<RecipeForm />} />
        <Route path="/recipes/edit/:id" element={<RecipeForm />} />
        <Route path="/recipes/:id" element={<RecipeDetails />} />
        <Route path="/community" element={<Community />} />
        <Route path="/community/new" element={<PostForm />} />
        <Route path="/community/edit/:id" element={<PostForm />} />
        <Route path="/community/:id" element={<PostDetails />} />
        <Route path="/consultations" element={<Consultations />} />
        <Route path="/consultations/:id" element={<Booking />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
