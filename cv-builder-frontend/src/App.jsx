import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import LandingPage from "./pages/LandingPage";
import FormPage from "./pages/FormPage";
import ListPage from "./pages/ListPage";
import ViewPage from "./pages/ViewPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/novo" element={<FormPage />} />
        <Route path="/lista" element={<ListPage />} />
        <Route path="/curriculo/:id" element={<ViewPage />} />
      </Routes>
    </Router>
  );
}

export default App;