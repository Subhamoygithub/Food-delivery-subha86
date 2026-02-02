import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const timeSlots = [
  "1:00 PM", "1:15 PM", "1:30 PM", "1:45 PM", "2:00 PM",
  "2:15 PM", "2:30 PM", "2:45 PM", "3:00 PM", "3:15 PM",
  "3:30 PM", "3:45 PM", "4:00 PM", "4:15 PM", "4:30 PM",
  "4:45 PM", "5:00 PM", "5:15 PM", "5:30 PM", "5:45 PM",
];

const BookTable = () => {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [meal, setMeal] = useState("Lunch");
  const [slot, setSlot] = useState("");
  const navi = useNavigate()
  const tokencheck = localStorage.getItem("token")

  const isFormValid = date && slot;

  const handleSubmit = () => {
    if (tokencheck) {
        alert(
      `Table Booked!\n\nDate: ${date}\nGuests: ${guests}\nMeal: ${meal}\nTime: ${slot}`
    );
    setTimeout(() => {
        navi("/")
    }, 1000);
        
    } else {
        alert("Please Login frist")
        navi("/login")
    }
    
  };

  return (
    <>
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

      {/* 2nd */}
       <div className="min-h-screen bg-gray-50 flex justify-center px-4 py-16">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8">

        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Book a Table
        </h1>

        {/* Booking Details */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">

          {/* Date */}
          <input
            type="date"
            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-pink-500"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* Guests */}
          <select
            className="border rounded-xl px-4 py-3"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            {[1,2,3,4,5,6].map((g) => (
              <option key={g}>{g} Guest{g > 1 && "s"}</option>
            ))}
          </select>

          {/* Meal */}
          <select
            className="border rounded-xl px-4 py-3"
            value={meal}
            onChange={(e) => setMeal(e.target.value)}
          >
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
          </select>

        </div>

        {/* Time Slots */}
        <h2 className="font-semibold text-lg mb-4">Select Slot</h2>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mb-10">
          {timeSlots.map((time) => (
            <button
              key={time}
              onClick={() => setSlot(time)}
              className={`border rounded-xl py-2 text-sm font-medium transition
                ${
                  slot === time
                    ? "bg-pink-500 text-white border-pink-500"
                    : "hover:border-pink-500 hover:text-pink-500"
                }`}
            >
              {time}
            </button>
          ))}
        </div>

        {/* Offer */}
        <div className="bg-gray-100 rounded-xl p-4 mb-6 flex items-center gap-4">
          <div className="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded-full">
            ✓
          </div>
          <div>
            <p className="font-semibold">Regular Table Reservation</p>
            <p className="text-sm text-gray-600">No cover charge required</p>
          </div>
        </div>

        {/* Proceed */}
        <button
          disabled={!isFormValid}
          onClick={handleSubmit}
          className={`w-full py-4 rounded-xl text-lg font-semibold transition
            ${
              isFormValid
                ? "bg-pink-500 hover:bg-pink-600 text-white"
                : "bg-gray-300 cursor-not-allowed"
            }`}
        >
          Proceed to Confirm
        </button>

      </div>
    </div>
    </>
   
  );
};

export default BookTable;
