import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          SOLARA<span>.</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/products" end>
            Products
          </NavLink>

          <NavLink to="/products/new" className="nav-button">
            + Add Product
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;