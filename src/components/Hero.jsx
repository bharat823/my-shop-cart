import React from "react";


function Hero({ title, subtitle , img }) {
  return (
    <section className="bg-green-600 text-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {title}
        </h1>

        <p className="text-lg text-gray-100 mb-6">
          {subtitle}
        </p>

      
      </div>
    </section>
  );
}

export default Hero;