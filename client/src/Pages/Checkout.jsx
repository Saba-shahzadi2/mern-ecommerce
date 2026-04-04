import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  // 🔹 All Hooks at the top
  const [cart, setCart] = useState(null);
  const [address, setAddress] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userId) {
      navigate("/");
      return;
    }

    const fetchData = async () => {
      try {
        const cartRes = await api.get(`/cart/${userId}`);
        const addrRes = await api.get(`/address/${userId}`);

        setCart(cartRes.data.cart || cartRes.data);
        setAddress(addrRes.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [userId]);

  // 🔹 Conditional rendering, hooks already defined
  if (!cart || !cart.items?.length) {
    return <div className="p-4">Loading cart...</div>;
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.productId.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert("Please select an address");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/order/place", {
        userId,
        address: selectedAddress,
      });
      navigate(`/order-success/${res.data.order._id}`); // OrderSuccess page
    } catch (err) {
      console.error(err);
      alert("There was a problem placing the order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <h2 className="font-semibold mb-2">Select Address</h2>

      {address.length === 0 && <p>No addresses found</p>}

      {address.map((addr) => (
        <div
          key={addr._id}
          onClick={() => setSelectedAddress(addr)}
          className={`border p-4 rounded mb-4 cursor-pointer ${
            selectedAddress?._id === addr._id
              ? "border-green-500 bg-green-100"
              : ""
          }`}
        >
          <p>{addr.fullName}</p>
          <p>{addr.phone}</p>
          <p>{addr.addressLine}</p>
          <p>
            {addr.city}, {addr.state} - {addr.pincode}
          </p>
        </div>
      ))}

      <h2 className="font-semibold mb-2">Order Summary</h2>

      {cart.items.map((item) => (
        <div key={item._id} className="flex justify-between mb-2">
          <span>{item.productId.title}</span>
          <span>
            {item.quantity} x ${item.productId.price}
          </span>
        </div>
      ))}

      <p className="font-bold mt-4">Total: ${total}</p>

      <button
        onClick={handlePlaceOrder}
        disabled={loading}
        className={`mt-4 px-6 py-2 rounded ${
          loading ? "bg-gray-400" : "bg-green-500 text-white"
        }`}
      >
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
};

export default Checkout;
