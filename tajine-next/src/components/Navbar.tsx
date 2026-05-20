'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="container mx-auto py-3 relative z-50">
      <div className="flex justify-between items-center px-4">
        {/* Logo */}
        <Link href="/" className="logo">
          <Image src="/image/Tajin.ma.png" alt="Tajin.ma" width={160} height={80} style={{ objectFit: 'contain' }} />
        </Link>

        {/* Mobile Toggle Button */}
        <button 
          className="lg:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-2 w-full ml-10">
          <ul className="flex items-center m-0 p-0 list-none space-x-4 me-auto" style={{ letterSpacing: '2px' }}>
            <li className="linkitem px-3">
              <Link className="text-light text-decoration-none py-2 px-3 block transition-colors" href="/">Home</Link>
            </li>
            
            {/* Dropdown */}
            <li className="linkitem px-3 relative" 
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}>
              <button 
                className="text-light text-decoration-none py-2 px-3 block transition-colors flex items-center bg-transparent border-0"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Menus <i className={`fa-solid fa-chevron-down ml-2 text-xs transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}></i>
              </button>
              
              {dropdownOpen && (
                <ul className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 list-none p-0 m-0">
                  <li><Link className="block px-4 py-2 text-gray-800 hover:bg-gray-100 text-decoration-none" href="/menus/breakfast">Breakfast</Link></li>
                  <li><Link className="block px-4 py-2 text-gray-800 hover:bg-gray-100 text-decoration-none" href="/menus/lunch">Lunch</Link></li>
                  <li><Link className="block px-4 py-2 text-gray-800 hover:bg-gray-100 text-decoration-none" href="/menus/dinner">Dinner</Link></li>
                  <li><hr className="my-2 border-gray-200" /></li>
                  <li><Link className="block px-4 py-2 text-gray-800 hover:bg-gray-100 text-decoration-none" href="/menus/ramadan">Ramadan🌙</Link></li>
                </ul>
              )}
            </li>
            
            <li className="linkitem px-3">
              <Link className="text-light text-decoration-none py-2 px-3 block transition-colors" href="/about">About Us</Link>
            </li>
            <li className="linkitem px-3">
              <Link className="text-light text-decoration-none py-2 px-3 block transition-colors" href="/contact">Contact Us</Link>
            </li>
            <li className="linkitem px-3">
              <Link className="text-light text-decoration-none py-2 px-3 block transition-colors" href="/blog">Blog</Link>
            </li>
          </ul>
          
          <div>
            <Link className="btn-book inline-block" href="/#book-table">Book Table</Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#854c2c] shadow-lg py-4 px-4 flex flex-col space-y-4 rounded-b-xl z-50">
          <ul className="flex flex-col m-0 p-0 list-none space-y-2">
            <li className="linkitem">
              <Link className="text-light text-decoration-none py-2 px-3 block" href="/" onClick={() => setIsOpen(false)}>Home</Link>
            </li>
            <li className="linkitem">
              <button 
                className="text-light text-decoration-none py-2 px-3 flex justify-between items-center w-full bg-transparent border-0"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Menus <i className={`fa-solid fa-chevron-down transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}></i>
              </button>
              {dropdownOpen && (
                <ul className="pl-6 mt-2 flex flex-col space-y-2 list-none p-0">
                  <li><Link className="text-light text-opacity-80 text-decoration-none block py-1" href="/menus/breakfast" onClick={() => setIsOpen(false)}>Breakfast</Link></li>
                  <li><Link className="text-light text-opacity-80 text-decoration-none block py-1" href="/menus/lunch" onClick={() => setIsOpen(false)}>Lunch</Link></li>
                  <li><Link className="text-light text-opacity-80 text-decoration-none block py-1" href="/menus/dinner" onClick={() => setIsOpen(false)}>Dinner</Link></li>
                  <li><Link className="text-light text-opacity-80 text-decoration-none block py-1" href="/menus/ramadan" onClick={() => setIsOpen(false)}>Ramadan🌙</Link></li>
                </ul>
              )}
            </li>
            <li className="linkitem">
              <Link className="text-light text-decoration-none py-2 px-3 block" href="/about" onClick={() => setIsOpen(false)}>About Us</Link>
            </li>
            <li className="linkitem">
              <Link className="text-light text-decoration-none py-2 px-3 block" href="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
            </li>
            <li className="linkitem">
              <Link className="text-light text-decoration-none py-2 px-3 block" href="/blog" onClick={() => setIsOpen(false)}>Blog</Link>
            </li>
          </ul>
          <div className="pt-2">
            <Link className="btn-book inline-block w-full text-center" href="/#book-table" onClick={() => setIsOpen(false)}>Book Table</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
