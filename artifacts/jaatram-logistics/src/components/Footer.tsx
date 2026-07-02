import React from 'react';
import { Link } from 'wouter';
import { MapPin, Phone, Mail, Clock, ArrowRight, Truck } from 'lucide-react';
import logoImg from '@assets/627636743_18307126606281858_5402149901765280831_n_1782958145650.jpg';

export default function Footer() {
  return (
    <footer className="bg-[#071122] text-white pt-16 pb-8 border-t border-secondary/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <img src={logoImg} alt="Jaatram Logistics Logo" className="h-12 w-auto rounded-sm object-cover" />
              <span className="font-heading font-bold text-2xl uppercase tracking-wider">
                Jaatram
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed text-sm">
              Professional last-mile delivery solutions across Ontario, Alberta, and British Columbia. Trust, speed, and precision in every parcel.
            </p>
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded bg-primary flex items-center justify-center border border-white/10 hover:border-secondary transition-colors cursor-pointer">
                <Truck size={18} className="text-secondary" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-4 h-[2px] bg-secondary"></span> Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Our Fleet', path: '/fleet' },
                { name: 'Partnerships', path: '/partnerships' },
                { name: 'Careers', path: '/careers' },
                { name: 'Track Shipment', path: '/track' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-gray-400 hover:text-secondary transition-colors flex items-center gap-2 text-sm group"
                  >
                    <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-4 h-[2px] bg-secondary"></span> Services
            </h4>
            <ul className="space-y-3">
              {[
                'Last-Mile Delivery',
                'E-Commerce Solutions',
                'Retail Delivery',
                'Vehicle Transport',
                'Fleet Support',
              ].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-gray-400 hover:text-secondary transition-colors text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-4 h-[2px] bg-secondary"></span> Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                <span>Toronto, ON<br />Operating across ON, AB, BC</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone size={18} className="text-secondary shrink-0" />
                <span>1-800-555-0199</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={18} className="text-secondary shrink-0" />
                <span>dispatch@jaatramlogistics.ca</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Clock size={18} className="text-secondary shrink-0" />
                <span>7 Days a Week, 6:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Jaatram Logistics. All rights reserved.</p>
          <p>Proudly serving Toronto and across Canada.</p>
        </div>
      </div>
    </footer>
  );
}
