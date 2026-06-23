import React from 'react';
import { Outlet, NavLink } from 'react-router';

const Layout = () => {
  return (
    <div className="w-full min-h-screen bg-white font-sans flex flex-col">
      <nav className="w-full bg-white h-24 flex items-center justify-between px-8 md:px-32">
        <div className="flex items-center gap-8">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `text-xl font-semibold tracking-wide transition-colors duration-200 ${
                isActive ? 'text-[#ba5d2c]' : 'text-[#102a42] hover:text-[#ba5d2c]'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/products" 
            className={({ isActive }) => 
              `text-xl font-semibold tracking-wide transition-colors duration-200 ${
                isActive ? 'text-[#ba5d2c]' : 'text-[#102a42] hover:text-[#ba5d2c]'
              }`
            }
          >
            Products
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `text-xl font-semibold tracking-wide transition-colors duration-200 ${
                isActive ? 'text-[#ba5d2c]' : 'text-[#102a42] hover:text-[#ba5d2c]'
              }`
            }
          >
            About
          </NavLink>
        </div>

        <div className="text-4xl font-extrabold tracking-widest text-[#102a42] italic font-serif select-none">
          comfy
        </div>

        <div className="relative cursor-pointer">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={2.5} 
            stroke="currentColor" 
            className="w-8 h-8 text-[#102a42]"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
          </svg>
          <span className="absolute -top-3 -right-3 bg-[#ba5d2c] text-white rounded-full text-xs w-6 h-6 flex items-center justify-center font-bold">
            0
          </span>
        </div>
      </nav>

      <main className="flex-1 w-full">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;