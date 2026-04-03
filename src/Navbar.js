import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => isActive ? "aktif" : ""}>
        Ana Sayfa
      </NavLink>

      <NavLink to="/filmler" className={({ isActive }) => isActive ? "aktif" : ""}>
        Filmler
      </NavLink>
    </nav>
  );
};

export default Navbar;