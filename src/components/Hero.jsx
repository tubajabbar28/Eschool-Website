import React, { useState, useEffect } from "react";

const Carousel = () => {
  // Slides data
  const slides = [
    {
      image:
        "https://th.bing.com/th/id/R.62300199067af67ae40e51e369aca16b?rik=knU76QtMUwZxfQ&pid=ImgRaw&r=0&sres=1&sresct=1",
      title: "Fun & Educational Adventures",
      desc: "Interactive lessons, exciting games, and captivating stories to make learning enjoyable for kids.",
    },
    {
      image:
        "https://img.freepik.com/premium-vector/groups-students-are-reading-studying-university-campus-preparation-graduation-people-read-books-study-graduate-from-universities_538213-147228.jpg",
      title: "Smart Learning for Smart Kids",
      desc: "A modern way of education with digital tools and activities to boost creativity and knowledge.",
    },
    {
      image:
        "https://tse1.mm.bing.net/th/id/OIP.RCw7ZB0cNz1b8t2MrKidMQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
      title: "Explore, Learn & Grow",
      desc: "We help children explore their talents, learn with fun, and grow with confidence.",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto change slide every 4 sec
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []); // slides.length ki zarurat nahi, ye fixed hai

  return (
    <div className="relative max-w-6xl mx-auto mt-10 overflow-hidden rounded-xl shadow-lg">
      {/* All slides wrapper */}
      <div
        className="flex transition-transform duration-700"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div key={i} className="w-full flex-shrink-0 flex p-6 bg-gray-900 text-white">
            {/* Left text */}
            <div className="w-1/3 pr-4">
              <h2 className="text-3xl font-bold mb-2">{s.title}</h2>
              <p>{s.desc}</p>
            </div>
            {/* Right image */}
            <div className="w-2/3">
              <img src={s.image} alt="" className="w-full h-96 object-cover rounded-lg" />
            </div>
          </div>
        ))}
      </div>

      {/* Left button */}
      <button
        onClick={() => setCurrent(current === 0 ? slides.length - 1 : current - 1)}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-white px-3 py-2 rounded-full shadow"
      >
        ◀
      </button>

      {/* Right button */}
      <button
        onClick={() => setCurrent((current + 1) % slides.length)}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-white px-3 py-2 rounded-full shadow"
      >
        ▶
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full ${current === i ? "bg-green-500" : "bg-gray-400"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
