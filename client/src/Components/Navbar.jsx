import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  // Fetch cart count
  useEffect(() => {
    const fetchCart = async () => {
      if (!userId) return;
      try {
        const { data } = await api.get(`/cart/${userId}`);
        const total = data.cart.items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        setCartCount(total);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCart();
    window.addEventListener("cartUpdate", fetchCart);

    return () => {
      window.removeEventListener("cartUpdate", fetchCart);
    };
  }, [userId]);

  // Logout
  const logOut = () => {
    localStorage.clear();
    setCartCount(0);
    navigate("/login");
  };

  // Optional: navigate to login / register pages
  const goToLogin = () => navigate("/login");
  const goToRegister = () => navigate("/signup");

  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-white">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-blue-600">
        Ayyan Store
      </Link>

      {/* Links / Actions */}
      <div className="flex items-center gap-4">
        {/* Cart */}
        <Link to="/cart" className="relative text-xl">
          <FaShoppingCart />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Auth Buttons */}
        {!userId ? (
          <>
            <button
              onClick={goToLogin}
              className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
            >
              Login
            </button>
            <button
              onClick={goToRegister}
              className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
            >
              Register
            </button>
          </>
        ) : (
          <button
            onClick={logOut}
            className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
