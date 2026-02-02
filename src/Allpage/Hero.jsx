import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-4"
      style={{ backgroundImage: "url('/heromain.webp')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative text-center z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-white">
          The Foodie Club
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mt-3">
          Delicious food for every mood
        </p>
      </div>

      {/* Buttons */}
      <div className="relative z-10 mt-10 flex flex-wrap justify-center gap-6">
         <Link to="/booktable">
          <button
          className="bg-white px-6 py-3 rounded-full font-semibold shadow-md
                     transition-all duration-300 hover:bg-yellow-400 hover:scale-105"
        >
          BOOK A TABLE
        </button>
         </Link>
       

        <Link to="/menu">
          <button
            className="bg-white px-6 py-3 rounded-full font-semibold shadow-md
                       transition-all duration-300 hover:bg-yellow-400 hover:scale-105"
          >
            VIEW OUR MENU
          </button>
        </Link>

        <Link to="/aboutus">
          <button
            className="bg-white px-6 py-3 rounded-full font-semibold shadow-md
                       transition-all duration-300 hover:bg-yellow-400 hover:scale-105"
          >
            ABOUT US
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
