import React from "react";
import Navbar from "../components/Navbar";
import EschoolFooter from "../components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-white py-20 text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
          📞 Get in Touch
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-gray-100">
          We’re here to answer your questions and guide you towards the best
          learning experience for your child ✨
        </p>
      </div>

      {/* Contact Info Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <MapPin className="w-8 h-8 text-white" />,
              title: "Address",
              text: "123 Main Street, Lahore, PK",
              color: "bg-indigo-500",
            },
            {
              icon: <Phone className="w-8 h-8 text-white" />,
              title: "Phone",
              text: "+92 300 1234567",
              color: "bg-green-500",
            },
            {
              icon: <Mail className="w-8 h-8 text-white" />,
              title: "Email",
              text: "info@eschool.com",
              color: "bg-pink-500",
            },
            {
              icon: <Clock className="w-8 h-8 text-white" />,
              title: "Working Hours",
              text: "Mon - Fri: 9 AM - 5 PM",
              color: "bg-yellow-500",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="p-6 bg-white shadow-xl rounded-2xl text-center hover:shadow-2xl hover:scale-105 transition transform"
            >
              <div
                className={`mx-auto w-14 h-14 flex items-center justify-center rounded-full ${item.color} mb-4`}
              >
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
              <p className="text-gray-600 mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Form */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              ✉️ Send Us a Message
            </h2>
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              ></textarea>
              <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition">
                🚀 Send Message
              </button>
            </form>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg border">
            <iframe
              title="School Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13622.472583608503!2d74.3587!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904dd!2sLahore!5e0!3m2!1sen!2s!4v1696535939097"
              width="100%"
              height="400"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Student Admission Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 bg-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            📝 Student Admission Form
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Student Name"
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input
              type="text"
              placeholder="Father's Name"
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input
              type="number"
              placeholder="Age"
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input
              type="text"
              placeholder="Class"
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input
              type="file"
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input
              type="text"
              placeholder="Contact No"
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input
              type="text"
              placeholder="Emergency No"
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <select className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none">
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            <input
              type="text"
              placeholder="B-Form No"
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none md:col-span-2"
            />
            <button className="md:col-span-2 mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-md">
              ✅ Submit Application
            </button>
          </form>
        </div>
      </section>

      <EschoolFooter />
    </>
  );
};

export default Contact;
