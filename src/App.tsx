import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Consultations from "./pages/Consultations";
import Community from "./pages/Community";
import PostDetails from "./pages/PostDetails";
import PostForm from "./pages/PostForm";
import TestLogin from "./pages/TestLogin";
import Booking from "./pages/Booking";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" />
        <Route path="/recipes" />
        <Route path="/community" element={<Community />} />
        <Route path="/community/test-login" element={<TestLogin />} />
        <Route path="/community/new" element={<PostForm />} />
        <Route path="/community/edit/:id" element={<PostForm />} />
        <Route path="/community/:id" element={<PostDetails />} />
        <Route path="/consultations" element={<Consultations />} />
        <Route path="/consultations/:id" element={<Booking />} />
        <Route path="/login" />
      </Routes>
    </>
  );
}

export default App;
