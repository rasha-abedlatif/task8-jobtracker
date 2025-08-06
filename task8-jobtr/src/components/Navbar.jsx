import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
<nav className="bg-[#2f4156] shadow-md sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
    <h1 className="text-2xl font-bold text-[#ffffff] tracking-tight">
      Job<span className="text-[#c8d9e6]">Tracker</span>
    </h1>

    <div className="space-x-4 text-sm md:text-base font-medium">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `px-4 py-2 rounded-full transition ${
            isActive
              ? 'bg-[#c8d9e6] text-[#2f4156]'
              : 'text-white hover:bg-[#567c8d] hover:text-white'
          }`
        }
      >
        Dashboard
      </NavLink>
      <NavLink
        to="/add"
        className={({ isActive }) =>
          `px-4 py-2 rounded-full transition ${
            isActive
              ? 'bg-[#c8d9e6] text-[#2f4156]'
              : 'text-white hover:bg-[#567c8d] hover:text-white'
          }`
        }
      >
        Add Job
      </NavLink>
    </div>
  </div>
</nav>


  );
};

export default Navbar;
