// Campuses.jsx
import React, { useState } from "react";

export default function Campuses() {
  const [selectedCampus, setSelectedCampus] = useState(null);

  const campuses = [
    {
      id: 1,
      name: "Lahore Campus",
      image:
        "https://i.pinimg.com/736x/8f/33/53/8f33535406ca2b7020eef361415036a3.jpg",
      details: "Yeh Lahore Campus ka detail hai.",
    },
    {
      id: 2,
      name: "Islamabad Campus",
      image:
        "https://th.bing.com/th/id/R.887750a991535c9a2183a327abbd5399?rik=r9xtoBLhVIBFyw&pid=ImgRaw&r=0",
      details: "Yeh Islamabad Campus ka detail hai.",
    },
    {
      id: 3,
      name: "Karachi Campus",
      image:
        "https://www.brandsynario.com/wp-content/uploads/2019/05/Karachi-University.png",
      details: "Yeh Karachi Campus ka detail hai.",
    },
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          🌍 Our Global Campuses
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {campuses.map((campus) => (
            <div
              key={campus.id}
              onClick={() => setSelectedCampus(campus)}
              className="cursor-pointer group bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300"
            >
              <div className="relative">
                <img
                  src={campus.image}
                  alt={campus.name}
                  className="w-full h-60 object-cover group-hover:scale-105 transition duration-300"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                  <p className="text-white font-semibold text-lg">
                    View Details
                  </p>
                </div>
              </div>
              <div className="p-5 text-center">
                <h3 className="text-xl font-semibold text-gray-800">
                  {campus.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedCampus && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl relative">
              <button
                onClick={() => setSelectedCampus(null)}
                className="absolute top-2 right-2 text-gray-500 hover:text-red-600 text-xl"
              >
                ✖
              </button>
              <img
                src={selectedCampus.image}
                alt={selectedCampus.name}
                className="w-full h-64 object-cover rounded-md"
              />
              <h2 className="text-2xl font-bold mt-4">
                {selectedCampus.name}
              </h2>
              <p className="mt-2 text-gray-600">{selectedCampus.details}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
