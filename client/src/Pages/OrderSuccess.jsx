import React from "react";
import { useParams } from "react-router-dom";

const OrderSuccess = () => {
  const { id } = useParams();
  const goHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full">
        {/*  Icon */}
        <div className="text-green-500 text-6xl mb-4">✔</div>

        {/*  Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Order Placed Successfully!
        </h1>
        <p>
          <span className="font-semibold">Your order id:</span> {id}
        </p>
        {/*  Message */}
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been placed and will be
          processed soon.
        </p>

        {/*  Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={goHome}
            className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
