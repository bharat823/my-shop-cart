import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {



  return (
    <div className="w-64 bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg">

      <Link to={`/product/${product.id}`}>
        <img
          src={product.thumbnail}
          alt={product.title }
          className="w-full h-48 object-cover"
        />
      </Link>

      <div className="p-4">

        <h2 className="text-lg font-semibold mb-1">
          {product.title}
        </h2>

        <div className="flex gap-2 mb-3">

          <span className="text-green-600 font-bold">
            ₹{product.price}
          </span>

          <span className="text-red-500 text-sm">
            {product.discountPercentage}% OFF
          </span>

        </div>

        <button className="w-full bg-green-600 text-white py-2 rounded-lg">
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;