import { Link, NavLink } from "react-router-dom";

import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import "./Navbar.css";

function Navbar() {
  const { cartCount } = useCart();

  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* BRAND */}

        <Link to="/" className="navbar-brand">
          NOVA<span>.</span>
        </Link>

        {/* NAVIGATION */}

        <nav className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `navbar-link ${isActive ? "active" : ""}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `navbar-link ${isActive ? "active" : ""}`
            }
          >
            Shop
          </NavLink>
        </nav>

        {/* ACTIONS */}

        <div className="navbar-actions">
          {isAuthenticated ? (
            <button
              type="button"
              className="navbar-login-button"
              onClick={logout}
              title={`Logged in as ${user?.name || "Guest"}`}
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="navbar-login">
              Login
            </Link>
          )}

          <Link
            to="/checkout"
            className="navbar-cart"
            aria-label={`Cart with ${cartCount} items`}
          >
            <span className="cart-label">Cart</span>

            <span className="cart-badge">{cartCount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
