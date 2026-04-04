import React from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import ProductDetails from "./Pages/ProductDetails";
import ProductList from "./admin/ProductList";
import AddProduct from "./admin/AddProduct";
import EditProduct from "./admin/EditProduct";
import Navbar from "./Components/Navbar";
import Cart from "./Pages/Cart";
import Checkout from "./Pages/Checkout";
import CheckoutAddress from "./Pages/CheckoutAddress";
import OrderSuccess from "./Pages/OrderSuccess";

// Layout
const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="cart" element={<Cart />} />

          {/* Checkout Flow */}
          <Route path="checkout-address" element={<CheckoutAddress />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="/order-success/:id" element={<OrderSuccess />} />

          {/* Admin */}
          <Route path="admin/products" element={<ProductList />} />
          <Route path="admin/products/add" element={<AddProduct />} />
          <Route path="admin/products/update/:id" element={<EditProduct />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
