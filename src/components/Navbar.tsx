
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Heart, Menu, X } from "lucide-react";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="sticky top-0 bg-white/95 backdrop-blur-sm shadow-sm z-50 py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Heart className="h-6 w-6 text-orange-500" />
          <Link to="/" className="font-bold text-xl md:text-2xl">Paws for a Cause</Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-6">
            <li><a href="#home" className="text-gray-700 hover:text-orange-500 transition-colors">Home</a></li>
            <li><a href="#animals" className="text-gray-700 hover:text-orange-500 transition-colors">Adote</a></li>
            <li><a href="#supporters" className="text-gray-700 hover:text-orange-500 transition-colors">Apoiadores</a></li>
            <li><a href="#contact" className="text-gray-700 hover:text-orange-500 transition-colors">Contato</a></li>
            <li>
              <Link to="/admin/login" className="text-gray-700 hover:text-orange-500 transition-colors">Sou admin</Link>
            </li>
          </ul>
          <Button className="bg-orange-500 hover:bg-orange-600">Doe Agora</Button>
        </div>

        {/* Mobile Navigation Toggle */}
        <button className="md:hidden" onClick={toggleMenu} aria-label="Abrir menu" aria-expanded={isOpen}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-white p-4 shadow-md animate-fade-in">
          <ul className="flex flex-col gap-4">
            <li><a href="#home" className="block py-2 text-gray-700 hover:text-orange-500" onClick={toggleMenu}>Home</a></li>
            <li><a href="#animals" className="block py-2 text-gray-700 hover:text-orange-500" onClick={toggleMenu}>Adote</a></li>
            <li><a href="#supporters" className="block py-2 text-gray-700 hover:text-orange-500" onClick={toggleMenu}>Apoiadores</a></li>
            <li><a href="#contact" className="block py-2 text-gray-700 hover:text-orange-500" onClick={toggleMenu}>Contato</a></li>
            <li>
              <Link to="/admin/login" className="block py-2 text-gray-700 hover:text-orange-500" onClick={toggleMenu}>
                Sou admin
              </Link>
            </li>
            <li>
              <Button className="w-full bg-orange-500 hover:bg-orange-600">Doe Agora</Button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
