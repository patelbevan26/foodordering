
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { totalItems } = useCart();

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(search.trim())}`);
    setMenuOpen(false);
  };

  return (
    <header className="main-header">
      <div className="header-top">
        <Link to="/" className="food-logo" aria-label="Foodies home">
          <span className="food-logo-icon">🍔</span>
          <span>Foodies</span>
        </Link>

        <form className="search-box" onSubmit={handleSearch}>
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            aria-label="Search food"
            placeholder="Search food or restaurants"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <div className="header-actions">
          <Link to="/watchlist" className="header-icon-link">
            <span aria-hidden="true">♡</span>
            <span>Saved</span>
          </Link>
          <Link to="/cart" className="cart-btn">
            <span aria-hidden="true">🛒</span>
            <span>Cart</span>
            <span className="cart-count" aria-label={`${totalItems} items in cart`}>
              {totalItems}
            </span>
          </Link>
          <Link to="/login" className="login-btn">Login</Link>
        </div>

        <button
          type="button"
          className="hamburger"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <nav
        id="primary-navigation"
        className={menuOpen ? "nav-menu active" : "nav-menu"}
        aria-label="Main navigation"
      >
        {[
          ["Home", "/"],
          ["Menu", "/menu"],
          ["Restaurants", "/restaurants"],
          ["My Orders", "/myorders"],
          ["About Us", "/about"],
          ["Contact", "/contact"]
        ].map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) => isActive ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;
