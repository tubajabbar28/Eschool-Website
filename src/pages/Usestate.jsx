import React, { useState } from "react";

function Usestate() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen transition-all duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <h1 className="text-3xl font-bold mb-5">
        {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-6 py-2 rounded-full font-semibold shadow-md bg-blue-500 text-white hover:bg-blue-600 transition"
      >
        {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>
    </div>
  );
}

export default Usestate;