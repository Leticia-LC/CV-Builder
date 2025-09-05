import { Link } from "react-router-dom";
import { FaHome, FaPlus, FaList } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <h1 className="font-bold text-lg">Currículo+</h1>
      <div className="flex gap-6">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80">
          <FaHome /> Início
        </Link>
        <Link to="/novo" className="flex items-center gap-2 hover:opacity-80">
          <FaPlus /> Novo
        </Link>
        <Link to="/lista" className="flex items-center gap-2 hover:opacity-80">
          <FaList /> Lista
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
