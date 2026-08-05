import React, { useState } from "react";

const Dashboard = () => {
  // State for toggling each section
  const [openSection, setOpenSection] = useState(null);

  // Function to toggle section
  const toggleSection = (section) => {
    if (openSection === section) {
      setOpenSection(null);
    } else {
      setOpenSection(section);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>

      <div className="space-y-4">
        {/* 1. Timetable */}
        <div className="bg-white rounded-2xl shadow-md">
          <button
            className="w-full text-left px-6 py-4 font-semibold text-lg flex justify-between items-center"
            onClick={() => toggleSection("timetable")}
          >
            📅 Lecture Timetable
            <span>{openSection === "timetable" ? "▲" : "▼"}</span>
          </button>
          {openSection === "timetable" && (
            <div className="px-6 py-4 text-gray-700 border-t border-gray-200">
              <ul className="space-y-2">
                <li>Monday: Math - 9:00 AM</li>
                <li>Tuesday: Science - 10:30 AM</li>
                <li>Wednesday: English - 12:00 PM</li>
                <li>Thursday: History - 9:00 AM</li>
                <li>Friday: Computer - 11:00 AM</li>
              </ul>
            </div>
          )}
        </div>

        {/* 2. Teacher Attendance */}
        <div className="bg-white rounded-2xl shadow-md">
          <button
            className="w-full text-left px-6 py-4 font-semibold text-lg flex justify-between items-center"
            onClick={() => toggleSection("teacherAttendance")}
          >
            👩‍🏫 Teacher Attendance
            <span>{openSection === "teacherAttendance" ? "▲" : "▼"}</span>
          </button>
          {openSection === "teacherAttendance" && (
            <div className="px-6 py-4 text-gray-700 border-t border-gray-200">
              <ul className="space-y-2">
                <li>Mr. John Doe - Present</li>
                <li>Mrs. Jane Smith - Absent</li>
                <li>Mr. Alan Brown - Present</li>
              </ul>
            </div>
          )}
        </div>

        {/* 3. Student Attendance */}
        <div className="bg-white rounded-2xl shadow-md">
          <button
            className="w-full text-left px-6 py-4 font-semibold text-lg flex justify-between items-center"
            onClick={() => toggleSection("studentAttendance")}
          >
            🧑‍🎓 Student Attendance
            <span>{openSection === "studentAttendance" ? "▲" : "▼"}</span>
          </button>
          {openSection === "studentAttendance" && (
            <div className="px-6 py-4 text-gray-700 border-t border-gray-200">
              <ul className="space-y-2">
                <li>Ali Khan - 95%</li>
                <li>Sara Ahmed - 90%</li>
                <li>Ahmed Raza - 85%</li>
              </ul>
            </div>
          )}
        </div>

        {/* 4. Holiday List */}
        <div className="bg-white rounded-2xl shadow-md">
          <button
            className="w-full text-left px-6 py-4 font-semibold text-lg flex justify-between items-center"
            onClick={() => toggleSection("holidays")}
          >
            🏖 Holiday List
            <span>{openSection === "holidays" ? "▲" : "▼"}</span>
          </button>
          {openSection === "holidays" && (
            <div className="px-6 py-4 text-gray-700 border-t border-gray-200">
              <ul className="space-y-2">
                <li>1 Jan - New Year</li>
                <li>23 Mar - Pakistan Day</li>
                <li>25 Dec - Christmas</li>
              </ul>
            </div>
          )}
        </div>

        {/* 5. Student Assignments */}
        <div className="bg-white rounded-2xl shadow-md">
          <button
            className="w-full text-left px-6 py-4 font-semibold text-lg flex justify-between items-center"
            onClick={() => toggleSection("assignments")}
          >
            📝 Assignments
            <span>{openSection === "assignments" ? "▲" : "▼"}</span>
          </button>
          {openSection === "assignments" && (
            <div className="px-6 py-4 text-gray-700 border-t border-gray-200">
              <ul className="space-y-2">
                <li>Math Assignment 1 - Due: 05 Oct</li>
                <li>Science Project - Due: 08 Oct</li>
                <li>English Essay - Due: 10 Oct</li>
              </ul>
            </div>
          )}
        </div>

        {/* 6. Test Announcements */}
        <div className="bg-white rounded-2xl shadow-md">
          <button
            className="w-full text-left px-6 py-4 font-semibold text-lg flex justify-between items-center"
            onClick={() => toggleSection("tests")}
          >
            📢 Test Announcements
            <span>{openSection === "tests" ? "▲" : "▼"}</span>
          </button>
          {openSection === "tests" && (
            <div className="px-6 py-4 text-gray-700 border-t border-gray-200">
              <ul className="space-y-2">
                <li>Math Test - 12 Oct</li>
                <li>Science Quiz - 15 Oct</li>
                <li>English Test - 18 Oct</li>
              </ul>
            </div>
          )}
        </div>

        {/* 7. Leave Status */}
        <div className="bg-white rounded-2xl shadow-md">
          <button
            className="w-full text-left px-6 py-4 font-semibold text-lg flex justify-between items-center"
            onClick={() => toggleSection("leaveStatus")}
          >
            🛏 Leave Status
            <span>{openSection === "leaveStatus" ? "▲" : "▼"}</span>
          </button>
          {openSection === "leaveStatus" && (
            <div className="px-6 py-4 text-gray-700 border-t border-gray-200">
              <ul className="space-y-2">
                <li>Ali Khan - Approved</li>
                <li>Sara Ahmed - Pending</li>
                <li>Ahmed Raza - Rejected</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
