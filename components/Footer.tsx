import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <span className="font-bold text-3xl text-white tracking-tighter">
              ENG<span className="text-blue-500">ARCH</span>
            </span>
            <p className="mt-6 text-slate-400 max-w-sm leading-relaxed">
              Aligning land, infrastructure, and environmental systems into functional and sustainable human settlements.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Services</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Urban Planning</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Environmental (ESIA)</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Surveying & GIS</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Civil Engineering</a></li>
            </ul>
          </div>

          <div id="contact">
            <h4 className="text-white font-bold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex gap-3 items-start">
                <MapPin size={18} className="text-blue-500 mt-0.5" />
                <span>Nairobi, Kenya</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={18} className="text-blue-500" />
                <span>info@engarch.co.ke</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={18} className="text-blue-500" />
                <span>+254 700 000 000</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-900 mt-16 pt-8 text-sm text-center text-slate-600">
          © {new Date().getFullYear()} Engarch Consultants Limited. All rights reserved.
        </div>
      </div>
    </footer>
  );
}