import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const CheckoutAddress = () => {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Save address
  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ important

    try {
      await api.post("/address/add", {
        ...form,
        userId,
      });

      navigate("/checkout");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Add Address</h2>

      <form onSubmit={handleSubmit} className="grid gap-3 max-w-md">
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            placeholder={key}
            value={form[key]}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        ))}

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Save Address
        </button>
      </form>
    </div>
  );
};

export default CheckoutAddress;
