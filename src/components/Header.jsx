import React from "react";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();

  const items = [
    {
      title: "Home",
      path: "/"
    },
    {
      title: "About",
      path: "/about"
    },
    {
      title: "store",
      path: "/store"
    },
    {
      title: "Contact",
      path: "/Contact"
    }
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-green-600 cursor-pointer">
          ShopCart
        </h1>

        {/* Navigation */}
        <ul className="flex gap-8">
          {items.map((item, index) => {
            const active = location.pathname === item.path;

            return (
              <Link key={index} to={item.path}>
                <li
                  className={`cursor-pointer px-4 py-1 font-bold rounded-2xl 
                  ${active ? "bg-green-600 text-white" : "bg-pink-400 text-white"}`}
                >
                  {item.title}
                </li>
              </Link>
            );
          })}
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          {/* Search Bar */}
          <div className="flex items-center border rounded-lg px-3 py-1">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search products..."
              className="outline-none"
            />
          </div>

          {/* Cart Icon */}
          <div className="relative cursor-pointer">
            <FaShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
              2
            </span>
          </div>

        </div>

      </div>
    </header>
  );
}

export default Header;