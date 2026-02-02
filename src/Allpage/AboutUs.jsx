import React from 'react'
import fleft from "../assets/1stleft.webp"
import Testimonial from "./Testimonial"
import { Link } from 'react-router-dom'

const AboutUs = () => {
  return (
    <>
      {/* main div */}
      <div className='min-h-screen'>
        {/* 1st */}
        <div className="bg-gradient-to-b from-[#FAF7F2] to-white">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 px-6 py-20">

            {/* Left Image */}
            <div className="w-full lg:w-1/2 max-w-xl">
              <img
                src={fleft}
                alt="Food"
                className="w-full h-[450px] object-cover rounded-3xl shadow-lg
                   transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Right Content */}
            <div className="w-full lg:w-1/2 max-w-xl text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                About Us
              </h1>

              <p className="text-gray-700 text-lg leading-relaxed font-medium">
                We have been serving irresistible comfort food since 2011.
                <br />
                Our mission is to keep you smiling with every bite.
                <br />
                Treat yourself to a feel-good meal today!
              </p>
            </div>

          </div>
        </div>


        {/* 2nd */}
        <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center px-6">
          <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div>
              <h1 className="text-5xl font-serif font-bold text-gray-900">
                A Matter of <br />
                <span className="text-yellow-700">Taste</span>
              </h1>

              <p className="mt-6 text-gray-600 leading-relaxed max-w-md">
                There's a reason our regulars have been coming back for more.
                Word of mouth has been our only advertisement—but happy mouths
                are the best ambassadors!
              </p>
            </div>

            {/* Right Card */}
            <div className="bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-3xl p-8 shadow-lg">

              {/* Item 1 */}
              <div className="flex gap-4 mb-8">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white font-semibold">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">
                    Fresh, Seasonal Ingredients
                  </h3>
                  <p className="text-sm text-gray-800 mt-1">
                    Our menu follows the seasons, featuring the best local
                    produce available.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex gap-4 mb-8">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white font-semibold">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">
                    Comfort Food, Elevated
                  </h3>
                  <p className="text-sm text-gray-800 mt-1">
                    We have simple crowd-favorites on the menu—but we do them
                    well. Our flavors stand out, guaranteed.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex gap-4">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white font-semibold">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">
                    Better Beverages
                  </h3>
                  <p className="text-sm text-gray-800 mt-1">
                    We're your cafe and barista in one, serving your favorite
                    cuppa by sun-up, and your cocktail-of-choice by sundown.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
        {/* CTA */}
        <div className="relative bg-gradient-to-b from-[#D9A441] via-[#F3CF6A] to-[#FBF1C7]">
          <div className="absolute inset-0 bg-white/20"></div>

          <div className="relative z-10 text-center py-24 px-6">
            <h2 className="text-4xl font-extrabold mb-6">
              Ready to taste the magic?
            </h2>
            <p className="text-gray-800 mb-10">
              Book a table or visit us today.
            </p>

            <Link to="/booktable">

              <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition">
                BOOK A TABLE
              </button>
            </Link>
          </div>
        </div>
        {/* {3rd .....} */}

        <Testimonial />
      </div>
      <div className="min-h-screen bg-gradient-to-b from-[#E0A800] via-[#F2C94C] to-[#F7E6A1]">
        <div className="flex flex-col items-center justify-center text-center px-4 py-24">
          <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-12">
            Swing by soon!
          </h1>

          <div className="space-y-10 text-gray-900">
            <div>
              <h2 className="font-bold text-lg">The Foodie Club</h2>
              <p className="text-sm">
                123 Anywhere St., Any City, State, Country 12345
              </p>
            </div>

            <div>
              <h2 className="font-bold text-lg">Email Address</h2>
              <p className="text-sm">hello@reallygreatsite.com</p>
            </div>

            <div>
              <h2 className="font-bold text-lg">Phone Number</h2>
              <p className="text-sm">(123) 456 7890</p>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default AboutUs
