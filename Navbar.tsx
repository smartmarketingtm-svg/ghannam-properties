import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@assets/logo.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/", label: "الرئيسية" },
    { href: "/properties", label: "العقارات" },
    { href: "/services", label: "خدماتنا" },
    { href: "/about", label: "من نحن" },
    { href: "/contact", label: "تواصل معنا" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#F5F2ED]/95 backdrop-blur-sm border-b border-[#0E0E0E]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <div className="cursor-pointer flex items-center gap-3">
                 <img src={logo} alt="Ghanam Real Estate" className="h-12 w-auto object-contain" />
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={`
                text-base font-medium transition-colors duration-200
                ${isActive(link.href) 
                  ? "text-[#C6A65D]" 
                  : "text-[#0E0E0E] hover:text-[#C6A65D]"}
              `}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <a 
              href="https://wa.me/201011244308" 
              target="_blank" 
              rel="noreferrer"
              className="bg-[#0E0E0E] text-[#F5F2ED] px-6 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-[#C6A65D] transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              <span>01011244308</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#0E0E0E] hover:text-[#C6A65D] focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#F5F2ED] border-b border-[#0E0E0E]/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className={`
                block px-3 py-2 rounded-md text-base font-medium
                ${isActive(link.href)
                  ? "text-[#C6A65D] bg-[#0E0E0E]/5"
                  : "text-[#0E0E0E] hover:text-[#C6A65D] hover:bg-[#0E0E0E]/5"}
              `}>
                {link.label}
              </Link>
            ))}
            <a 
              href="https://wa.me/201011244308"
              target="_blank" 
              rel="noreferrer"
              className="block w-full text-center mt-4 bg-[#0E0E0E] text-[#F5F2ED] px-6 py-3 rounded-md font-medium"
            >
              تواصل عبر واتساب
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
