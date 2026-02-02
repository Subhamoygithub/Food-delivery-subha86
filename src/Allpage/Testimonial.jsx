import React from "react";

const communityData = [
  {
    name: "Mara",
    subtitle: "regular since 2015",
    text: `Foodie is a huge part of my life. The staff feels like family,
    and they know just how I like my coffee and my gourmet burger fix!`,
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  },
  {
    name: "Brock",
    subtitle: "new in town",
    text: `I stumbled upon Foodie when I was exploring my new neighborhood.
    Everyone was so friendly, and the food was delish! Will be back.`,
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  },
  {
    name: "Steffi",
    subtitle: "lives around the corner",
    text: `So glad to have a neighborhood cafe, hangout spot, and bar all in one
    and nearby! Comfort food in a comforting atmosphere—need I say more?`,
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  },
];

const Community = () => {
  return (
    <section className="w-full bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">
          From Our <span className="text-yellow-700">Community</span>
        </h2>

        <div className="mt-16 grid md:grid-cols-3 gap-12">
          {communityData.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col items-center transition-transform duration-300 hover:-translate-y-2"
            >
              {/* Image Wrapper */}
              <div
                className="w-44 h-44 mb-6 overflow-hidden 
                rounded-[40%_60%_55%_45%/55%_45%_60%_40%]
                shadow-md transition-all duration-300
                group-hover:shadow-xl"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Text */}
              <h3 className="text-lg font-bold text-gray-900">
                {item.name},{" "}
                <span className="font-normal text-gray-600">
                  {item.subtitle}
                </span>
              </h3>

              <p className="mt-4 text-sm text-gray-600 leading-relaxed max-w-xs">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Community;
