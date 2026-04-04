import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const getProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`); // ✅ direct fetch
      setProduct(res.data.product);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]); // ✅ dependency fix

  // Loading
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading...
      </div>
    );
  }

  // Not found
  if (!product) {
    return (
      <div className="text-center mt-10 text-red-500">Product not found</div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-4xl w-full grid md:grid-cols-2 gap-6">
        {/* Image */}
        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-80 object-contain"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-3">{product.title}</h1>

            <p className="text-gray-600 mb-4">{product.description}</p>

            <p className="text-xl font-bold text-blue-600 mb-4">
              Rs {product.price}
            </p>

            <span className="inline-block bg-gray-200 px-3 py-1 rounded-full text-sm">
              {product.category}
            </span>
          </div>

          <button className="mt-6 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
