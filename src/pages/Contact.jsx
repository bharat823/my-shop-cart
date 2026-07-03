import React from "react";
import Hero from "../components/Hero";
function Contact() {
  return (
 
 <>  
  
       <section className="bg-gray-100 py-16">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-8">
          Contact Us
        </h2>
        

        {/* Contact Form */}
        <form className="bg-white shadow-md rounded-lg p-8 space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Send Message
          </button>

        </form>
         <div className="w-full h-96">
        <iframe
          title="location"
          src="https://www.google.com/maps?q=jaipur/goplapura&output=embed"
          className="w-full h-full rounded-lg border"
          loading="lazy"
        ></iframe>
      </div>

      </div>
      
       </section>
  
 </>   

  );
}

export default Contact;