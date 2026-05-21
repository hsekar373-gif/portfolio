import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-indigo-600">Rajasekar R.</h1>
      <div className="space-x-6 font-medium">
        <a href="#home" className="hover:text-indigo-600 transition">Home</a>
        <a href="#about" className="hover:text-indigo-600 transition">About</a>
        <a href="#skills" className="hover:text-indigo-600 transition">Skills</a>
        <a href="#projects" className="hover:text-indigo-600 transition">Projects</a>
        <a href="#contact" className="hover:text-indigo-600 transition">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;