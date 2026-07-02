import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import logoImg from '@assets/627636743_18307126606281858_5402149901765280831_n_1782958145650.jpg';

export default function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Fleet', path: '/fleet' },
    { name: 'Partnerships', path: '/partnerships' },
    { name: 'Careers', path: '/careers' },
    { name: 'Track', path: '/track' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location === '/';
  const transparentMode = isHome && !isScrolled;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        transparentMode ? 'bg-transparent text-white' : 'bg-primary text-white shadow-md'
      }`}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 z-50">
          <img src={logoImg} alt="Jaatram Logistics Logo" className="h-10 w-auto rounded-sm object-cover" />
          <span className="font-heading font-bold text-xl uppercase tracking-wider hidden sm:block">
            Jaatram Logistics
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 font-medium text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`hover:text-secondary transition-colors ${
                location === link.path ? 'text-secondary' : ''
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/quote"
            className="bg-secondary text-primary hover:bg-secondary/90 px-6 py-2 rounded font-bold transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(212,165,0,0.3)]"
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden z-50 p-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={`fixed inset-0 bg-primary z-40 transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col justify-center items-center gap-6`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.path}
            onClick={() => setMobileMenuOpen(false)}
            className={`text-2xl font-heading font-bold hover:text-secondary ${
              location === link.path ? 'text-secondary' : 'text-white'
            }`}
          >
            {link.name}
          </Link>
        ))}
        <Link
          href="/quote"
          onClick={() => setMobileMenuOpen(false)}
          className="bg-secondary text-primary px-8 py-3 rounded text-xl font-bold mt-4"
        >
          Get a Quote
        </Link>
      </div>
    </header>
  );
}
