import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import EschoolFooter from "../components/Footer";

const Gallery = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Page load hote hi popup show ho
    setShowPopup(true);
  }, []);

  const photos = [
    "https://tse1.mm.bing.net/th/id/OIF.BoD4FeMYQhx7GmN9Rvf2Vw?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse4.mm.bing.net/th/id/OIP.Ded7FQlVSVBJetJbTdfukgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://th.bing.com/th/id/R.fea14c4971d7a13abb500d252d8ef294?rik=yG6ma76jV5Lp4Q&riu=http%3a%2f%2fpbs.twimg.com%2fmedia%2fB9QRmb1CIAM5Vx2.jpg&ehk=q5%2btIleb%2bb7T1AErg3mOc85av7Vh6t%2b2Nwqv4KkfWJo%3d&risl=&pid=ImgRaw&r=0",
    "data:image/webp;base64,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",
    "https://tse4.mm.bing.net/th/id/OIP.DKmXa61XrhcTVQXlQjuOaAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://goemkarponn.com/wp-content/uploads/2021/09/WhatsApp-Image-2021-09-01-at-10.43.29-AM.jpeg",
    "https://i.ytimg.com/vi/uEI3TE0fYhI/maxresdefault.jpg",
    "https://tse3.mm.bing.net/th/id/OIP.Hm6UeCo3lzWK7QjRF9oSJAHaFc?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse2.mm.bing.net/th/id/OIP.nHi8iKO_GBxGUsc2OhQ1tQHaFj?w=800&h=600&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse2.mm.bing.net/th/id/OIP._mB2w4EW6jNLRMIMCE9tCQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    // 👇 Added 3 new pics
    "https://tse3.mm.bing.net/th/id/OIP.C4DxdAeMl18Wv21neaJDZAHaE6?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse2.mm.bing.net/th/id/OIP.BhTQPOepguQEwVtrFpWgIQHaE5?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://media.springernature.com/lw900/springer-cms/rest/v1/content/25878052/data/v1",
  ];

  return (
    <>
      <Navbar />

      {/* Hero Heading */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-16 text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold">📸 Our School Gallery</h1>
        <p className="mt-3 text-lg md:text-xl text-gray-200">
          A glimpse of <span className="font-semibold">learning</span>,{" "}
          <span className="font-semibold">fun</span> & beautiful{" "}
          <span className="font-semibold">memories</span>
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {photos.map((src, index) => (
            <div
              key={index}
              className={`overflow-hidden rounded-[2.5rem] shadow-xl hover:shadow-2xl transform hover:scale-105 transition duration-500 ${
                index % 5 === 0 ? "row-span-2" : "row-span-1"
              }`}
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover rounded-[2.5rem]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Popup Modal with Balloon Style */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
          <div
            className="relative text-center max-w-lg mx-4 p-10 animate-balloon"
            style={{
              background: "linear-gradient(135deg, #a78bfa, #6366f1)",
              borderRadius: "60% 60% 60% 60% / 70% 70% 40% 40%",
              boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
              color: "white",
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-3 right-3 text-white text-2xl font-bold hover:text-red-300"
            >
              ❌
            </button>
            <h2 className="text-3xl font-extrabold drop-shadow-md">
              🎈 Welcome to our memories 🎉
            </h2>
            <p className="mt-3 text-lg drop-shadow-sm">
              Relive the best moments of school life captured forever 💖
            </p>
          </div>
        </div>
      )}

      <EschoolFooter />

      {/* Balloon Animation Style */}
      <style>{`
        @keyframes balloon {
          0% { transform: scale(0.3) translateY(100px); opacity: 0; }
          50% { transform: scale(1.1) translateY(-20px); opacity: 1; }
          70% { transform: scale(0.95) translateY(10px); }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        .animate-balloon {
          animation: balloon 0.9s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default Gallery;
