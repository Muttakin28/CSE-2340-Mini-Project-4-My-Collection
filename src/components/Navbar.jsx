import { NavLink } from "react-router-dom";

export default function Navbar() {
  // NavLink adds the class "active" to the link of the current page
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <span className="brand">My Collection</span>
        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/items">Places</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
      </div>
    </nav>
  );
}
