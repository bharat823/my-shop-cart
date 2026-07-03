import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function DynamicPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  if (!product) {
    return <h2 className="text-center mt-10 text-xl">Loading...</h2>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-10">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full rounded-xl shadow-md"
        />

        <div>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

          <p className="text-gray-600 mb-4">{product.description}</p>

          <p className="text-2xl text-green-600 font-bold mb-3">
            ₹ {product.price}
          </p>

          <p className="text-lg mb-2">Rating: ⭐ {product.rating}</p>

          <p className="text-lg mb-2">Brand: {product.brand}</p>

          <p className="text-lg mb-5">Stock: {product.stock}</p>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
