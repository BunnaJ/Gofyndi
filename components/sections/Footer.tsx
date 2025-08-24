import {  Instagram, Twitter, Linkedin } from "lucide-react";
import Logo from "../wayHouse/Logo";

export default function Footer() {
  return (
    <footer className="  py-12 mt-20 bg-[#f8fafb] ">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <Logo/>
          <p className="mt-3 text-sm">
            Discover trusted vendors near you, connect instantly, and grow with confidence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-[var(--color1)]">Home</a></li>
            <li><a href="/vendors" className="hover:text-[var(--color1)]">Vendors</a></li>
            <li><a href="/categories" className="hover:text-[var(--color1)]">Categories</a></li>
            <li><a href="/about" className="hover:text-[var(--color1)]">About</a></li>
            <li><a href="/contact" className="hover:text-[var(--color1)]">Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-white">Terms of Service</a></li>
            <li><a href="/faq" className="hover:text-white">FAQs</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold  mb-3">Get in Touch</h3>
          <p className="text-sm">support@gofyndi.com</p>
          <p className="text-sm">+234 800 123 4567</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className=""><Instagram size={18} /></a>
            <a href="#" className=""><Twitter size={18} /></a>
            <a href="#" className=""><Linkedin size={18} /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
        <p>© {new Date().getFullYear()} GoFyndi. All rights reserved.</p>
      </div>
    </footer>
  );
}
