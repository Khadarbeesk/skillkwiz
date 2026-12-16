
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const getLinkClass = (href: string) =>
    `relative group px-5 py-3 text-base font-bold transition-all ${
      pathname === href ? "text-blue-600" : "text-gray-800"
    }`;

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav className="flex flex-col w-full md:w-4/5 lg:w-3/5 xl:w-1/2 mx-auto bg-white/90 text-gray-800 rounded-b-2xl shadow-xl backdrop-blur-sm border-b border-gray-200">

        <div className="flex items-center justify-between px-6 h-20">

          {/* Mobile Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="md:hidden flex items-center text-blue-600 font-bold"
          >
            <div className="h-14 flex items-center">
              <Image
                src="/images/SVG File- logo.svg"
                alt="SkillKwiz Logo"
                width={200}
                height={76}
                priority
                className="object-contain"
              />
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-800 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-7 w-7" />
            ) : (
              <Menu className="h-7 w-7" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-center md:flex-1">

            {/* Desktop Logo */}
            <Link
              href="/"
              className="flex items-center px-6 text-blue-600 font-bold"
            >
              <div className="h-14 flex items-center">
                <Image
                  src="/images/SVG File- logo.svg"
                  alt="SkillKwiz Logo"
                  width={150}
                  height={52}
                  priority
                  className="object-contain"
                />
              </div>
            </Link>

            <Link href="/" className={getLinkClass("/")}>
              <span>Home</span>
              <span className="absolute left-0 bottom-1 w-full h-0.5 bg-gradient-to-r from-blue-500 to-blue-700 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <Link href="/about" className={getLinkClass("/about")}>
              <span>About Us</span>
              <span className="absolute left-0 bottom-1 w-full h-0.5 bg-gradient-to-r from-blue-500 to-blue-700 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <Link href="/services" className={getLinkClass("/services")}>
              <span>Services</span>
              <span className="absolute left-0 bottom-1 w-full h-0.5 bg-gradient-to-r from-blue-500 to-blue-700 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <Link href="/blog" className={getLinkClass("/blog")}>
              <span>Blog</span>
              <span className="absolute left-0 bottom-1 w-full h-0.5 bg-gradient-to-r from-blue-500 to-blue-700 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-white/95 rounded-b-2xl absolute top-0 left-0 w-full pt-20 shadow-xl backdrop-blur-sm border-b border-gray-200">

            <Link
              href="/"
              className="text-gray-800 relative group px-5 py-3 text-base font-bold w-full text-center"
              onClick={closeMenu}
            >
              <span>Home</span>
              <span className="absolute left-1/4 right-1/4 bottom-1 w-1/2 h-0.5 bg-gradient-to-r from-blue-500 to-blue-700 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <Link
              href="/about"
              className="text-gray-800 relative group px-5 py-3 text-base font-bold w-full text-center"
              onClick={closeMenu}
            >
              <span>About Us</span>
              <span className="absolute left-1/4 right-1/4 bottom-1 w-1/2 h-0.5 bg-gradient-to-r from-blue-500 to-blue-700 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <Link
              href="/services"
              className="text-gray-800 relative group px-5 py-3 text-base font-bold w-full text-center"
              onClick={closeMenu}
            >
              <span>Services</span>
              <span className="absolute left-1/4 right-1/4 bottom-1 w-1/2 h-0.5 bg-gradient-to-r from-blue-500 to-blue-700 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

            <Link
              href="/blog"
              className="text-gray-800 relative group px-5 py-3 text-base font-bold w-full text-center"
              onClick={closeMenu}
            >
              <span>Blog</span>
              <span className="absolute left-1/4 right-1/4 bottom-1 w-1/2 h-0.5 bg-gradient-to-r from-blue-500 to-blue-700 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </Link>

          </div>
        )}
      </nav>
    </div>
  );
}
