import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Store() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // Get Products
  function getProduct() {
    axios
      .get("https://dummyjson.com/products")
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  // Get Categories
  function getCategories() {
    axios
      .get("https://dummyjson.com/products/categories")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getProduct();
    getCategories();
  }, []);

  return (
    <section className="bg-gray-100 cursor-pointer">
      <div className="max-w-7xl mx-auto px-10 py-10">

        <button className="bg-blue-600 text-white px-5 py-2 mb-10 rounded-lg hover:bg-pink-300">
          Shop Now
        </button>

        <div className="grid grid-cols-5 gap-10">

          {/* LEFT CATEGORY SIDEBAR */}
          <div className="col-span-1 bg-white p-5 rounded-xl shadow-md gap-20 ">

            <h2 className=" bg-amber-500 text-white px-5 py-2 mb-10 rounded-lg hover:bg-pink-300 text-xl font-bold mb-5 text-center  hover:-translate-x-2 duration-75  ">
              Categories
            </h2>

            {categories.map((cat, index) => (
              <div key={index} className="mb-10 bg-fuchsia-400 rounded-2xl text-center font-semibold py-2 ">

                <Link
                  to={`/category/${cat.name}`}
                  className="block hover:text-blue-600 "
                >
                  {cat.name}
                </Link>

              </div>
            ))}

          </div>

          {/* RIGHT PRODUCT GRID */}
          <div className="col-span-4 grid grid-cols-4 gap-10">

            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300"
              >

                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-52 object-cover rounded-t-xl"
                  />
                </Link>

                <div className="p-4">

                  <h3 className="text-lg font-semibold">
                    {product.title}
                  </h3>

                  <div className="flex items-center justify-between mt-4">

                    <span className="text-green-600 text-xl font-bold">
                      ${product.price}
                    </span>

                    <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700">
                      Add to Cart
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Store;