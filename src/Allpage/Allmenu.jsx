import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const foodItems = [
  {
    id: 1,
    name: "Butter Chicken",
    price: 399,
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    category: "Non-Veg",
  },
  {
    id: 2,
    name: "Paneer Tikka Masala",
    price: 349,
    img: "https://images.unsplash.com/photo-1628294896516-344152572ee8",
    category: "Veg",
  },
  {
    id: 3,
    name: "Mutton Biriyani",
    price: 649,
    img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=687&auto=format&fit=crop",
    category: "Non-Veg",
  },
  {
    id: 4,
    name: "Crispy Chicken Bites",
    price: 249,
    img: "https://plus.unsplash.com/premium_photo-1669742928112-19364a33b530",
    category: "Non-Veg",
  },
  {
    id: 5,
    name: "Garlic Bread",
    price: 199,
    img: "https://images.unsplash.com/photo-1573140401552-3fab0b24306f",
    category: "Veg",
  },
  {
    id: 6,
    name: "Cold Coffee",
    price: 149,
    img: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054",
    category: "Drink",
  },
  {
    id: 7,
    name: "Chocolate Lava Cake",
    price: 199,
    img: "https://images.unsplash.com/photo-1673551490812-eaee2e9bf0ef",
    category: "Dessert",
  },
];

const Order = () => {
  const [cart, setCart] = useState({});
  const [success, setSuccess] = useState("");
    const navi = useNavigate()
  const addItem = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        ...item,
        qty: (prev[item.id]?.qty || 0) + 1,
      },
    }));
  };

  const removeItem = (id) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[id].qty === 1) delete updated[id];
      else updated[id].qty -= 1;
      return updated;
    });
  };

  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const placeOrder = () => {
    if (total === 0) return;
    // setSuccess(" Order placed successfully!");
   
    setTimeout(() => setSuccess(" Order placed successfully!"), 3000);
    //  setCart({});
  };

  return (
    <>
      {/* HEADER */}
      <div className="bg-gradient-to-b from-[#FAF7F2] to-white py-20 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900">
          Order Your Food
        </h1>
        <p className="text-gray-600 mt-4">
          Freshly prepared, just for you 
        </p>
      </div>

      {/* MAIN */}
      <div className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

          {/* FOOD LIST */}
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-8">
            {foodItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl shadow-lg p-6
                hover:shadow-2xl transition"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-48 object-cover rounded-xl
                  transition-transform duration-300 hover:scale-105"
                />

                <div className="flex justify-between items-center mt-4">
                  <h3 className="font-bold text-xl">{item.name}</h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-yellow-100">
                    {item.category}
                  </span>
                </div>

                <p className="text-gray-600 mt-1">₹{item.price}</p>

                <button
                  onClick={() => addItem(item)}
                  className="mt-4 bg-yellow-500 hover:bg-yellow-600
                  text-black font-semibold px-5 py-2 rounded-full transition"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          {/* CART */}
          <div className="bg-white rounded-3xl shadow-lg p-6 h-fit sticky top-10">
            <h2 className="text-2xl font-bold mb-6">Your Order</h2>

            {Object.keys(cart).length === 0 ? (
              <p className="text-gray-500">Your cart is empty</p>
            ) : (
              <div className="space-y-4">
                {Object.values(cart).map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        ₹{item.price} × {item.qty}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="w-8 h-8 rounded-full bg-gray-200 font-bold"
                      >
                        −
                      </button>
                      <button
                        onClick={() => addItem(item)}
                        className="w-8 h-8 rounded-full bg-yellow-500 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}

                <div className="border-t pt-4 mt-4 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                <button
                  onClick={placeOrder}
                  className="w-full mt-6 bg-black text-white py-3
                  rounded-full font-semibold hover:bg-gray-800 transition"
                >
                  Place Order
                </button>

                {success && (
                  <p className="text-green-600 text-center mt-4">
                    {success}
                  </p>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
};

export default Order;
