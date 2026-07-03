import React from "react";
import Hero from "../components/Hero";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <>
      <Hero
        title="404 - Page Not Found "
        subtitle="Sorry, the page you are looking for does not exist."
      />

      <section className="py-16 bg-gray-100 text-center animate-bounce ">
        <div className="max-w-4xl mx-auto px-4 animate-bounce">

          <h2 className="text-4xl font-bold mb-4 text-red-500">
             404 - Oops! Page Not Found
          </h2>

          <p className="text-gray-600 mb-8">
            The page you are trying to access may have been removed,
            renamed, or is temporarily unavailable.
          </p>

          <Link to="/">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
              Go Back Home
            </button>
          </Link>

        </div>
      </section>
    </>
  );
}

export default NotFound;