import React, { useState } from "react";
import api from "../api/axios";

const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/register", form);

      setMsg("Account created successfully ");
      console.log(res.data);

      // reset form
      setForm({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setMsg(
        "Error: " + (error.response?.data?.message || "Something went wrong")
      );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-4">Create Account</h2>

        {/* Message */}
        {msg && <p className="text-center text-sm mb-3 text-blue-500">{msg}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            value={form.name}
            placeholder="Enter your name"
            required
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            name="email"
            value={form.email}
            type="email"
            placeholder="Enter your email"
            required
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            name="password"
            value={form.password}
            type="password"
            placeholder="Enter your password"
            required
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
