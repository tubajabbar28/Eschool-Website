import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = (props) => {
  const [open, setOpen] = useState(false);
  const location = useLocation(); // current page check karne ke liye

  return (
    <>
      {/* Navbar */}
      <nav className="bg-black">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-3 text-white">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="https://img.freepik.com/premium-vector/illustration-graduation-logo-template-design-elements_718265-724.jpg?w=740"
              alt="logo"
              className="h-8 w-8"
            />
            <span className="font-bold text-lg">eSchool</span>
          </div>

          {/* Menu */}
          <ul className="hidden md:flex gap-6">
            <Link to="/">Home</Link>
            <Link to="/About">About</Link>
            <Link to="/Gallery">Gallery</Link>
            <Link to="/Courses"></Link>
            <Link to="/Contact">Contact</Link>
              <Link to="/usestate">usestate</Link>
          </ul>

          {/* Right side images */}
          <div className="flex gap-3">
            <img
              src="https://thumbs.dreamstime.com/z/various-cartoon-pencils-15249741.jpg"
              alt="student"
              className="h-8 w-8 rounded-full border"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135810.png"
              alt="teacher"
              className="h-8 w-8 rounded-full border"
            />
          </div>
        </div>
      </nav>

      {/* Hero Section only Home par */}
      {location.pathname === "/" && (
        <section
          className="relative h-72 flex items-center text-white px-6"
          style={{
            backgroundImage:
              "url('https://img.freepik.com/free-photo/book-library-with-open-textbook_1150-5916.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Content */}
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl font-bold">
              Welcome to <span className="text-green-400">eSchool</span>
            </h1>
            <p className="mt-2">
              Empowering students with knowledge and skills for a brighter
              future.
            </p>

            {/* Dropdown */}
            <div className="mt-4 relative">
              <button
                onClick={() => setOpen(!open)}
                className="bg-green-500 px-4 py-2 rounded-full"
              >
                Explore Pages ▼
              </button>

              {open && (
                <div className="absolute mt-2 bg-white text-black rounded shadow w-40">
                  <Link
                    to="/About"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    About
                  </Link>
                  <Link
                    to="/Gallery"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Gallery
                  </Link>
                  <Link
                    to="/Courses"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Courses
                  </Link>
                  <Link
                    to="/Contact"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Contact
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Navbar;
