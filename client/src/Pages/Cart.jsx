import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const userId = localStorage.getItem("userId");
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  const loadCart = async () => {
    if (!userId) return;
    try {
      const res = await api.get(`/cart/${userId}`);
      setCart(res.data.cart);
    } catch (error) {
      console.error("Error loading cart:", error);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const removeItem = async (productId) => {
    try {
      await api.delete(`/cart/remove`, { data: { userId, productId } });
      loadCart();
      window.dispatchEvent(new Event("cartUpdate"));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      await api.put(`/cart/update`, { userId, productId, quantity });
      loadCart();
      window.dispatchEvent(new Event("cartUpdate"));
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  if (!cart || !cart.items?.length) {
    return <div className="p-4">Your cart is empty.</div>;
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.productId.price * item.quantity,
    0
  );

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>

      {cart.items.map((item) => (
        <div key={item._id} className="flex justify-between border-b py-2">
          <div>
            <h3>{item.productId.title}</h3>
            <p>${item.productId.price}</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() =>
                updateQuantity(item.productId._id, item.quantity - 1)
              }
            >
              -
            </button>
            <span>{item.quantity}</span>
            <button
              onClick={() =>
                updateQuantity(item.productId._id, item.quantity + 1)
              }
            >
              +
            </button>
            <button onClick={() => removeItem(item.productId._id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="mt-4 font-bold">Total: ${total}</div>

      <button
        onClick={() => navigate("/checkout-address")}
        className="w-full bg-blue-500 text-white p-2 rounded mt-4"
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
