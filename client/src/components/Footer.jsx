import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
   
<footer className="bg-emerald-950 text-emerald-50">

  {/* Main Footer */}
  <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">

    {/* Brand and CTA */}
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-14">

      <div className="max-w-md">
        <h2 className="text-3xl font-serif text-amber-100 mb-4">
          🌿 Homegrown Naturals
        </h2>

        <p className="text-emerald-100/70 text-sm leading-7">
          Bringing nature closer to your home. Discover
          our homemade natural products, thoughtfully
          crafted with care, simplicity and love.
        </p>
      </div>

      <a
        href="https://wa.me/919805690461?text=Hello%21%20I%20visited%20your%20website%20and%20have%20a%20query.%20Could%20you%20please%20help%20me%3F"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 px-7 py-4 bg-amber-100 hover:bg-amber-200 text-emerald-950 font-semibold rounded-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span className="text-xl">💬</span>
        Chat With Us
        <span>→</span>
      </a>

    </div>

    <div className="h-px bg-emerald-800 mb-12"></div>

    {/* Footer Links */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

      {/* About */}
      <div>
        <h3 className="text-amber-100 font-semibold text-lg mb-5">
          About Us
        </h3>

        <p className="text-sm text-emerald-100/65 leading-7">
          We believe in the beauty of natural living.
          Our goal is to bring quality homemade products
          and a little touch of nature into your everyday life.
        </p>
      </div>

      {/* Explore */}
      <div>
        <h3 className="text-amber-100 font-semibold text-lg mb-5">
          Explore
        </h3>

        <ul className="space-y-3 text-sm text-emerald-100/70">
          <li>
            <a href="#home" className="hover:text-amber-200 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#products" className="hover:text-amber-200 transition-colors">
              Our Products
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-amber-200 transition-colors">
              About Us
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-amber-200 transition-colors">
              Contact Us
            </a>
          </li>
        </ul>
      </div>

      {/* Customer Support */}
      <div>
        <h3 className="text-amber-100 font-semibold text-lg mb-5">
          Customer Support
        </h3>

        <ul className="space-y-3 text-sm text-emerald-100/70">
          <li>
            <a href="#faq" className="hover:text-amber-200 transition-colors">
              FAQs
            </a>
          </li>
          <li>
            <a href="#shipping" className="hover:text-amber-200 transition-colors">
              Shipping Information
            </a>
          </li>
          <li>
            <a href="#privacy" className="hover:text-amber-200 transition-colors">
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="#terms" className="hover:text-amber-200 transition-colors">
              Terms & Conditions
            </a>
          </li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 className="text-amber-100 font-semibold text-lg mb-5">
          Get In Touch
        </h3>

        <div className="space-y-4 text-sm text-emerald-100/70">

          <a
            href="https://wa.me/919805690461"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-amber-200 transition-colors"
          >
            <span>📱</span>
            +91 98056 90461
          </a>

          <p className="flex items-start gap-3">
            <span>🌱</span>
            <span>Made with care, inspired by nature.</span>
          </p>

          <p className="text-emerald-100/50 leading-6">
            Have a question? We're always happy to help!
          </p>

        </div>
      </div>

    </div>

    {/* Bottom Footer */}
    <div className="border-t border-emerald-800 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">

      <p className="text-xs text-emerald-100/50 text-center">
        © {new Date().getFullYear()} Homegrown Naturals.
        All rights reserved.
      </p>

      <p className="text-xs text-emerald-100/50">
        Made with ❤️ for natural living.
      </p>

    </div>

  </div>
</footer>

  );
}

export default Footer;