import React from "react";
import { Link, Links } from "react-router-dom";

const menuData = [
  {
    title: "Salad Wraps",
    desc: "A healthy, flavorful choice, wrapped in freshness",
    img: "https://images.unsplash.com/photo-1550317138-10000687a72b",
  },
  {
    title: "Pasta Classics",
    desc: "Bold flavors meet perfectly al dente pasta",
    img: "https://images.unsplash.com/photo-1529042410759-befb1204b468",
  },
  {
    title: "Pizza Bestsellers",
    desc: "Big on flavor with that perfect cheesy stretch and crispy crust",
    img: "https://images.unsplash.com/photo-1613564834361-9436948817d1?q=80&w=743&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Desserts",
    desc: "Pick from old-school treats and fun new flavors",
    img: "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3",
  },
];
const menuItems = [
  {
    title: "Gourmet Burgers",
    desc: "Packed with flavor and cooked to perfection",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
  {
    title: "Chicken Wings",
    desc: "Paired with dipping sauces that are too good to pass up",
    img: "https://plus.unsplash.com/premium_photo-1669742928112-19364a33b530?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Thirst Quenchers",
    desc: "Choose from classic blends and unique concoctions",
    img: "https://images.unsplash.com/photo-1544145945-f90425340c7e",
  },
];

const MenuSection = () => {
  return (
    <>
     <section className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-10 items-center">

        {/* Left Content */}
        <div className="lg:col-span-1 text-center lg:text-left">
          <h2 className="text-5xl font-serif font-bold text-gray-900 leading-tight">
            On the <br /> Menu
          </h2>

     <Link to="/allmenu">
          <button className="mt-8 bg-black text-white px-6 py-3 text-sm font-semibold tracking-wide 
                             hover:bg-gray-900 transition">
            VIEW FULL MENU
          </button>
     </Link>
        </div>

        {/* Cards */}
        <div className="lg:col-span-3 grid md:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
          <Link to="/allmenu">
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg
                         transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="px-5 py-6 text-center">
                <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          </Link>
          ))}
        </div>

      </div>
    </section>
    <section className="w-full bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {menuData.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-md 
                         transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Bottom Content */}
              <div className="bg-yellow-400 px-4 py-5 text-center">
                <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-800 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
    
    
    </>
  );
};

export default MenuSection;
