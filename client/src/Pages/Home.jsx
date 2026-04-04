import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const loadProducts = async () => {
    try {
      const res = await api.get(
        `/products?search=${search}&category=${category}`
      );
      setProducts(res.data.products);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [search, category]);

  const addToCart = async (productId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please log in to add items to your cart.");
      return;
    }
    try {
      const res = await api.post(`/cart/add`, { userId, productId });
      const total = res.data.cart.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      window.dispatchEvent(new Event("cartUpdate")); // update Navbar cart count
      alert("Item added to cart!");
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Product Category</h1>

      {/* Search + Filter */}
      <div className="mb-6 flex flex-col md:flex-row gap-4 justify-center">
        <input
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded-lg w-full md:w-1/3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          onChange={(e) => setCategory(e.target.value)}
          className="border p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Categories</option>
          <option value="mobile">Mobile</option>
          <option value="accessories">Accessories</option>
          <option value="laptop">Laptop</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-xl p-4 flex flex-col items-center shadow hover:shadow-xl transition duration-300"
          >
            <Link to={`/product/${product._id}`} className="w-full">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-40 object-contain mb-3"
              />
              <h2 className="text-lg font-semibold text-center line-clamp-2">
                {product.title}
              </h2>
              <p className="text-blue-600 font-bold mt-2">Rs {product.price}</p>
            </Link>

            {/* Add to Cart button should be inside map, per product */}
            <button
              onClick={() => addToCart(product._id)}
              className="mt-2 w-full bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
