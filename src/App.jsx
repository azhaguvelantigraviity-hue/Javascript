import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function BusinessWebsite() {
  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <header className="bg-white shadow-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-900">Your Business</h1>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center bg-linear-to-r from-blue-900 to-blue-600 text-white text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">We Help Your Business Grow</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Professional solutions tailored to your business needs.
          </p>
          <a
            href="#contact"
            className="bg-white text-blue-900 px-8 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
          >
            Get a Quote
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">About Us</h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            We are a dedicated team committed to delivering high-quality
            services that drive results. Our mission is to provide innovative
            and reliable solutions for businesses of all sizes.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-12">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Consulting",
              "Marketing Solutions",
              "Business Strategy",
            ].map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <h4 className="text-xl font-semibold mb-4">{service}</h4>
                <p className="text-gray-600">
                  High-quality {service.toLowerCase()} tailored to your needs.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-8">Contact Us</h3>
          <div className="space-y-4 text-lg">
            <div className="flex justify-center items-center gap-3">
              <Phone size={20} /> <span>+123 456 7890</span>
            </div>
            <div className="flex justify-center items-center gap-3">
              <Mail size={20} /> <span>info@yourbusiness.com</span>
            </div>
            <div className="flex justify-center items-center gap-3">
              <MapPin size={20} /> <span>Your City, Country</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        © {new Date().getFullYear()} Your Business. All rights reserved.
      </footer>
    </div>
  );
}
