import React from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";

function Home() {
  const products = [
    {
      id: 1,
      name: "Smart Phone",
      price: "$1150",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹$450",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      id: 3,
      name: "Laptop",
      price: "$1110",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    },
    {
      id: 4,
      name: "Headphones",
      price: "$99",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
  ];

  return (
    <div>

     <section
  className="bg-cover bg-center text-white py-32 text-center cursor-pointer "
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1607083206968-13611e3d76db')",
  }}
>

  <motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
 
</motion.div>
  <h1 className="text-5xl font-bold mb-4 text-fuchsia-400 font-serif cursor-pointer ">Welcome to 
    <span className="text-blue-500"> Our Store</span></h1>

  <p className="  mb-6 text-2xl text-whaite font-mono cursor-pointer">Best Products at Best Prices</p>

  <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 cursor-pointer">
    Shop Now
  </button>
</section>

      {/* Store Section */}
      <section className="bg-gray-100 py-12 cursor-pointer">
        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-3xl font-bold text-center mb-10">
            Featured Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-52 object-cover rounded-t-xl"
                />

                <div className="p-4">
                  <h3 className="text-lg font-semibold">{product.name}</h3>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-green-600 text-xl font-bold">
                      {product.price}
                    </span>

                    <button className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;