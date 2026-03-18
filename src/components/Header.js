import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Badge } from "react-bootstrap";
import logo from "../images/logo.png";
import { ShoppingCart } from "lucide-react";
import { FaUser } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

const Header = () => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    if (loggedUser) {
      setUser(loggedUser);
    }
  }, []);

  // Logout function
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm sticky-top">
      <div className="container-fluid">

        {/* Logo */}
        <img
          src={logo}
          alt="Company Logo"
          style={{ width: "50px", height: "auto", borderRadius: "5px" }}
        />

        <Link className="navbar-brand fw-bold fs-4 text-primary" to="/">
          Fast Food
        </Link>

        <div className="collapse navbar-collapse">

          {/* Center Menu */}
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-bold">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/menu">Menu</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-danger" to="/admin">Admin</Link>
            </li>
          </ul>

          {/* Right Side */}
          <div className="d-flex align-items-center">

            {/* User Login Info */}
            {user ? (
              <div className="d-flex align-items-center me-3">

                <FaUser className="me-2" size={18} />

                <span className="me-3 fw-semibold text-dark">
                  {user.name}
                </span>

                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={logout}
                >
                  Logout
                </Button>

              </div>
            ) : (
              <Link
                to="/login"
                className="me-3 text-decoration-none fw-semibold text-dark"
              >
                Login / SignUp
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="px-2 position-relative text-dark">
              <ShoppingCart size={26} />

              {cartItemCount > 0 && (
                <Badge
                  pill
                  bg="danger"
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;