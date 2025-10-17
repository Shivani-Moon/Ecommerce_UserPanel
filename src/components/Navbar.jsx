import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <Link className="navbar-brand" to="/">ECOMMERCE</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          {user?.role === "admin" && <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>}
          <li className="nav-item"><Link className="nav-link" to="/products">Products</Link></li>
        </ul>
        <ul className="navbar-nav">
          <li className="nav-item me-3">
            <Link className="nav-link" to="/cart">Cart ({cart.length})</Link>
          </li>
          {user ? (
            <li className="nav-item"><button className="btn btn-light btn-sm" onClick={handleLogout}>Logout</button></li>
          ) : (
            <li className="nav-item"><Link className="btn btn-light btn-sm" to="/login">Login</Link></li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
