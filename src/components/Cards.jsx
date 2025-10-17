import React from "react";
import { Link } from "react-router-dom";

const Cards = () => {
  const cardsData = [
    {
      id: 1,
      title: "Pre-Primary School",
      desc: "Education that sparks curiosity and creativity.",
      img: "https://tse2.mm.bing.net/th/id/OIP.panuisR_7iDIsDEsmM4e3wHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
      link: "/About"
    },
    {
      id: 2,
      title: "Secondary School",
      desc: "Education that empowers and inspires lifelong learning.",
      img: "https://th.bing.com/th/id/R.f52e3f5f3f2d1d33dbfd131bbb8d7503?rik=6FTDlaLD%2fp705A&pid=ImgRaw&r=0",
      link: "/About"
    },
    {
      id: 3,
      title: "Higher Secondary School",
      desc: "Education that prepares for future success and leadership.",
      img: "https://tse3.mm.bing.net/th/id/OIP.3RGup2qpf1mFvctiV6daBAHaE6?rs=1&pid=ImgDetMain&o=7&rm=3",
      link: "/About"
    },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Educational Programs for every Stage
          </h2>
          <p className="text-gray-600 mt-2">
            Choose from a variety of programs designed to nurture and educate students at every level.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cardsData.map((card) => (
            <div
              key={card.id}
              className="bg-black rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300"
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-gray-300 mb-4">{card.desc}</p>
                <Link
                  to={card.link}
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Explore
                </Link >
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cards;
