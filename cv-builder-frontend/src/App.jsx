import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import FormPage from "./pages/FormPage";
import ListPage from "./pages/ListPage";
import ViewPage from "./pages/ViewPage";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/criar-curriculo" element={<FormPage />} />
          <Route path="/visualizar-curriculos" element={<ListPage />} />
          <Route path="/curriculo/:id" element={<ViewPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
