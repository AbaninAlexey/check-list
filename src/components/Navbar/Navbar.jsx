import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <ul style={{ listStyle: "none", display: "flex", gap: "10px" }}>
        <li>
          <NavLink to="/">Главная</NavLink>
        </li>
        <li>
          <NavLink to="/about">О нас</NavLink>
        </li>
        <li>
          <NavLink to="/posts">Посты</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;