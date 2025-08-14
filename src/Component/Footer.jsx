import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#080D27] text-white pt-12 pb-6">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-6 flex flex-wrap gap-10 justify-center items-center">
        {/* Brand & Description */}
        <div className="flex-1 min-w-[250px]">
          <img src="/images/logo.png" alt="Brand Logo" className="w-36 mb-4" />
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Serving royal flavors with love! Enjoy our freshly prepared dishes,
            crafted with the finest ingredients for an unforgettable dining
            experience.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="text-lg font-semibold mb-4 text-[#2EF2FF]">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {[
              { name: "Home", href: "/" },
              { name: "Menu", href: "/menu" },
              { name: "Special Offers", href: "/offers" },
              { name: "Contact", href: "/contact" },
            ].map((link, i) => (
              <li key={i}>
                <a
                  href={link.href}
                  className="hover:text-[#2EF2FF] transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex-1 min-w-[250px]">
          <h3 className="text-lg font-semibold mb-4 text-[#2EF2FF]">
            Contact Us
          </h3>
          <p className="text-gray-400 text-sm">123 Royal Street, Food City</p>
          <p className="text-gray-400 text-sm">Phone: +91 98765 43210</p>
          <p className="text-gray-400 text-sm">Email: support@royaldine.com</p>
          <div className="flex gap-4 mt-4 text-gray-400">
            {[
              { icon: <FaFacebookF />, href: "#" },
              { icon: <FaInstagram />, href: "#" },
              { icon: <FaTwitter />, href: "#" },
              { icon: <FaYoutube />, href: "#" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                className="hover:text-[#2EF2FF] transition-colors duration-200 text-lg"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Royal Dine. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
