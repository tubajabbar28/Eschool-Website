import React from "react";
import Navbar from "../components/Navbar";
import EschoolFooter from "../components/Footer";

const Courses = () => {
  const schoolCourses = [
    { name: "Play Group", fee: "PKR 3,000 / month" },
    { name: "Nursery", fee: "PKR 3,500 / month" },
    { name: "Prep", fee: "PKR 4,000 / month" },
    { name: "Class 1", fee: "PKR 4,500 / month" },
    { name: "Class 2", fee: "PKR 5,000 / month" },
    { name: "Class 3", fee: "PKR 5,500 / month" },
    { name: "Class 4", fee: "PKR 6,000 / month" },
    { name: "Class 5", fee: "PKR 6,500 / month" },
    { name: "Class 6", fee: "PKR 7,000 / month" },
    { name: "Class 7", fee: "PKR 7,500 / month" },
    { name: "Class 8", fee: "PKR 8,000 / month" },
    { name: "Class 9", fee: "PKR 8,500 / month" },
    { name: "Class 10", fee: "PKR 9,000 / month" },
    { name: "Class 11 (1st Year)", fee: "PKR 10,000 / month" },
    { name: "Class 12 (2nd Year)", fee: "PKR 11,000 / month" },
  ];

  const extraCourses = [
    {
      name: "Web Development",
      duration: "6 Months",
      fee: "PKR 25,000",
      image: "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg",
    },
    {
      name: "Graphic & Art Designing",
      duration: "4 Months",
      fee: "PKR 18,000",
      image: "https://img.freepik.com/free-vector/graphic-design-software-concept-illustration_114360-6047.jpg",
    },
    {
      name: "App Development",
      duration: "8 Months",
      fee: "PKR 35,000",
      image: "https://img.freepik.com/free-vector/app-development-illustration_52683-47931.jpg",
    },
    {
      name: "Spoken English",
      duration: "3 Months",
      fee: "PKR 10,000",
      image: "https://img.freepik.com/free-vector/english-courses-abstract-concept_335657-3005.jpg",
    },
    {
      name: "Digital Marketing",
      duration: "5 Months",
      fee: "PKR 22,000",
      image: "https://img.freepik.com/free-vector/digital-marketing-concept_23-2147986526.jpg",
    },
    {
      name: "Animation & Video Editing",
      duration: "6 Months",
      fee: "PKR 28,000",
      image: "https://img.freepik.com/free-vector/video-editing-software-concept-illustration_114360-9313.jpg",
    },
    {
      name: "Photography",
      duration: "3 Months",
      fee: "PKR 15,000",
      image: "https://img.freepik.com/free-vector/photography-concept-illustration_114360-1739.jpg",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-white py-20 text-center shadow-xl">
        <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
          📚 Explore Our Courses
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-100 max-w-2xl mx-auto">
          From Playgroup to Intermediate & Professional Skill-based Programs
        </p>
      </div>

      {/* School Courses Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
            🎓 School Classes & Fee Structure
          </h2>
          <div className="overflow-x-auto rounded-xl shadow-2xl border border-gray-200 backdrop-blur-md bg-white/70">
            <table className="w-full text-left">
              <thead className="bg-indigo-700 text-white">
                <tr>
                  <th className="py-4 px-6 text-lg">Class</th>
                  <th className="py-4 px-6 text-lg">Fee (Monthly)</th>
                </tr>
              </thead>
              <tbody>
                {schoolCourses.map((course, index) => (
                  <tr
                    key={index}
                    className={`${
                      index % 2 === 0 ? "bg-gray-50/70" : "bg-white/80"
                    } hover:bg-indigo-50 transition`}
                  >
                    <td className="py-4 px-6 font-semibold text-gray-800">
                      {course.name}
                    </td>
                    <td className="py-4 px-6 text-indigo-700 font-medium">
                      {course.fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Extra Courses Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
            💡 Professional / Skill Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {extraCourses.map((course, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 border border-gray-100"
              >
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-44 object-cover rounded-t-2xl group-hover:scale-105 transition"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-indigo-700 mb-2">
                    {course.name}
                  </h3>
                  <p className="text-gray-600 mb-1">⏳ {course.duration}</p>
                  <p className="text-gray-800 font-semibold">💰 {course.fee}</p>
                  <button className="mt-5 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg font-medium shadow-md hover:from-indigo-700 hover:to-purple-700 transition">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EschoolFooter />
    </>
  );
};

export default Courses;
