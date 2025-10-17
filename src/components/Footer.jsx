import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGooglePlay, FaApple } from 'react-icons/fa';

const EschoolFooter = () => {
  const UsefulLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#' },
    { name: 'Photos', href: '#' },
    { name: 'Videos', href: '#' },
    { name: 'Contact Us', href: '#' },
  ];

  const QuickLinks = [
    { name: 'Admin Login', href: '#' },
    { name: 'Terms & Conditions', href: '#' },
    { name: 'Privacy - Policy', href: '#' },
    { name: 'Refund Cancellation', href: '#' },
  ];

  const AppDownloads = [
    { type: 'Student & Parent', store: 'Android App', icon: FaGooglePlay, href: '#' },
    { type: 'Student & Parent', store: 'iOS App', icon: FaApple, href: '#' },
    { type: 'Staff & Teacher', store: 'Android App', icon: FaGooglePlay, href: '#' },
    { type: 'Staff & Teacher', store: 'iOS App', icon: FaApple, href: '#' },
  ];

  const Socials = [
    { icon: FaFacebookF, href: '#' },
    { icon: FaInstagram, href: '#' },
    { icon: FaLinkedinIn, href: '#' },
  ];

  return (
    <footer className="bg-[#1e293b] text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Section 1: Logo and Description */}
          <div className="flex flex-col space-y-4">
            <div className="text-xl font-bold flex items-center">
              <span className="text-3xl mr-2">⭐</span>eSchool <span className="text-sm font-normal ml-1">SAAS VERSION</span>
            </div>
            <p className="text-gray-400 text-sm max-w-xs">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.
            </p>
            <div className="flex space-x-4 mt-4">
              {Socials.map((social, index) => (
                <a key={index} href={social.href} className="bg-gray-700 p-3 rounded-md hover:bg-blue-600 transition duration-300">
                  <social.icon className="text-white text-lg" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Section 2: Useful Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Useful Links</h3>
            <ul className="space-y-2">
              {UsefulLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-blue-400 transition duration-300 text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Quick Links</h3>
            <ul className="space-y-2">
              {QuickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-blue-400 transition duration-300 text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Section 4: Download Eschool Apps */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Download Eschool Apps</h3>
            <div className="space-y-4">
              {AppDownloads.map((app, index) => (
                <a key={index} href={app.href} className="flex items-center space-x-3 group">
                  <app.icon className="text-3xl text-gray-300 group-hover:text-green-400 transition duration-300" />
                  <div className="text-sm">
                    <p className="font-medium text-green-400">{app.type}</p>
                    <p className="text-gray-400">{app.store}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default EschoolFooter;