import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const linkBase =
    "px-3 py-2 rounded-lg hover:bg-blue-700 transition text-sm md:text-base";
  const linkActive = "bg-blue-700";

  return (
    <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight">
          CV Builder
        </Link>
        <div className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : ""}`
            }
          >
            Início
          </NavLink>
          <NavLink
            to="/criar-curriculo"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : ""}`
            }
          >
            Criar Currículo
          </NavLink>
          <NavLink
            to="/visualizar-curriculos"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : ""}`
            }
          >
            Currículos
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
