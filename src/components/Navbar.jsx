import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/authSlice";

function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [term, setTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?q=${encodeURIComponent(term)}`);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="header">
      <div className="topbar">
        <Link to="/" className="logo">
          MAKEUP SHOP
        </Link>

        <form className="search" onSubmit={handleSearch}>
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search a product..."
            aria-label="Search a product"
          />
        </form>

        <div className="actions">
          {user ? (
            <Link to="/profile" className="action">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1-5 15-5 16 0" />
              </svg>
              <span>{user.name}</span>
            </Link>
          ) : (
            <>
              <Link to="/login" className="action">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1-5 15-5 16 0" />
                </svg>
                <span>Login</span>
              </Link>
              <Link to="/register" className="action">
                Register
              </Link>
            </>
          )}
          <Link to="/cart" className="action" aria-label="Cart">
            <svg viewBox="0 0 24 24">
              <path d="M5 8h14l-1 13H6z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {cartCount > 0 && <span className="count">{cartCount}</span>}
          </Link>
        </div>
      </div>

      <nav className="menu">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/products">Products</NavLink>
        {user && <NavLink to="/profile">My orders</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        {user && (
          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}
export default Navbar;
