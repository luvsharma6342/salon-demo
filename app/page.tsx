"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { services, images } from "./data/data"

export default function Home() {
  const [open, setOpen] = useState(false);


  return (
    <div className="font-sans pt-16">
      {/* PREMIUM NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/70 border-b border-pink-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* LOGO */}
          <h1 className="text-2xl font-bold tracking-wide text-pink-600">
            Glow Beauty
          </h1>

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
            <a href="#home" className="hover:text-pink-600 transition">
              <li>Home</li>
            </a>
            <a href="#services" className="hover:text-pink-600 transition">
              <li>Services</li>
            </a>
            <a href="#gallery" className="hover:text-pink-600 transition">
              <li>Gallery</li>
            </a>
            <a href="#contact" className="hover:text-pink-600 transition">
              <li>Contact</li>
            </a>
          </ul>

          {/* CTA BUTTON */}
          <a
            href="https://wa.me/919899999999"
            className="hidden md:inline-block bg-pink-600 text-white px-5 py-2 rounded-full shadow-md hover:bg-pink-700 transition"
          >
            Book Now
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="md:hidden mx-4 rounded-2xl bg-white shadow-xl border p-6">
            <ul className="flex flex-col gap-6 text-gray-700 font-medium text-lg">
              <a href="#home"><li onClick={() => setOpen(false)}>Home</li></a>
              <a href="#services"><li onClick={() => setOpen(false)}>Services</li></a>
              <a href="#gallery"><li onClick={() => setOpen(false)}>Gallery</li></a>
              <a href="#contact"><li onClick={() => setOpen(false)}>Contact</li></a>
            </ul>

            {/* MOBILE CTA */}
            <a
              href="https://wa.me/919899999999"
              className="block mt-6 bg-pink-600 text-white text-center py-3 rounded-lg font-semibold"
            >
              Book Appointment
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative h-[90vh] flex items-center justify-center text-center px-4"
      >
        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
            alt="beauty"
            className="w-full h-full object-cover"
          />
          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* CONTENT */}
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Luxury Beauty Experience
            <br />
            <span className="text-pink-400">Redefined</span>
          </h1>

          <p className="text-gray-200 text-lg md:text-xl mb-8">
            Premium salon services that enhance your natural beauty and confidence
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919899999999"
              className="bg-pink-600 hover:bg-pink-700 transition text-white px-8 py-3 rounded-lg shadow-lg font-semibold"
            >
              Book Appointment
            </a>

            <a
              href="#services"
              className="border border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-black transition"
            >
              Explore Services
            </a>
          </div>

          {/* TRUST LINE */}
          <p className="text-gray-300 text-sm mt-6">
            ✨ Trusted by 1000+ happy clients
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="py-24 bg-linear-to-b from-white via-pink-50 to-white text-center"
      >
        {/* HEADING */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          Our Signature Services
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-16">
          Indulge in world-class beauty treatments designed to elevate your elegance
          and confidence
        </p>

        {/* GRID */}
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {services.map((s, i) => (
            <div
              key={i}
              className="group relative p-px rounded-2xl bg-linear-to-br from-pink-200 via-pink-400 to-pink-200 hover:scale-[1.03] transition duration-300"
            >
              {/* INNER CARD */}
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 h-full flex flex-col justify-between shadow-lg">

                {/* TOP */}
                <div>
                  {/* ICON */}
                  <div className="text-4xl mb-4 transition group-hover:scale-110">
                    {s.icon}
                  </div>

                  {/* TITLE */}
                  <h3 className="text-xl font-semibold mb-2">
                    {s.name}
                  </h3>

                  {/* DESCRIPTION (NEW) */}
                  <p className="text-sm text-gray-500 mb-4">
                    Premium care with expert professionals
                  </p>
                </div>

                {/* BOTTOM */}
                <div>
                  {/* PRICE */}
                  <p className="text-pink-600 font-bold text-lg mb-4">
                    {s.price}
                  </p>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/919899999999?text=Hi,%20I%20want%20to%20book%20${s.name}`}
                    className="block w-full text-sm text-white bg-pink-600 hover:bg-pink-700 transition px-4 py-2 rounded-lg shadow-md"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16">
          <a
            href="https://wa.me/919899999999"
            className="inline-block bg-black text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition shadow-lg"
          >
            Book Your Appointment
          </a>
          <p className="text-sm text-gray-400 mt-3">
            ✨ Personalized services • Premium products • Expert stylists
          </p>
        </div>
      </section>

      {/* PREMIUM GALLERY */}
      <section
        id="gallery"
        className="py-24 bg-linear-to-b from-white via-pink-50 to-white text-center"
      >
        {/* HEADER */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          Our Signature Work
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-16">
          A glimpse of elegance, transformation, and artistry crafted by our experts
        </p>

        {/* GRID */}
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {images.map((img, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl shadow-lg"
            >
              {/* IMAGE */}
              <img
                src={img}
                alt="gallery"
                className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-700"
              />

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* TEXT OVERLAY */}
              <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 translate-y-6 group-hover:translate-y-0 transition duration-500 text-left">
                <h3 className="text-white text-lg font-semibold">
                  Luxury Transformation
                </h3>
                <p className="text-gray-300 text-sm">
                  Premium beauty styling
                </p>
              </div>

              {/* GLOW BORDER EFFECT */}
              <div className="absolute inset-0 rounded-3xl ring-1 ring-pink-200 group-hover:ring-pink-400 transition"></div>
            </div>
          ))}
        </div>

        {/* CTA BLOCK */}
        <div className="mt-20 flex flex-col items-center">
          <p className="text-gray-600 mb-6 text-lg">
            Ready for your transformation?
          </p>

          <a
            href="https://wa.me/919899999999"
            className="bg-black text-white px-10 py-4 rounded-full text-lg font-semibold shadow-xl hover:scale-105 hover:bg-gray-900 transition duration-300"
          >
            Book Your Appointment
          </a>

          <p className="text-sm text-gray-400 mt-4">
            ✨ Trusted by 1000+ clients • Premium products • Expert artists
          </p>
        </div>
      </section>

      {/* PREMIUM CONTACT */}
      <section
        id="contact"
        className="py-20 bg-linear-to-b from-white via-pink-50 to-white"
      >
        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Experience luxury beauty services tailored just for you. Book your
            appointment in seconds.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT - INFO */}
          <div className="space-y-8">
            <p className="text-lg text-gray-600 leading-relaxed">
              Step into a world of elegance and transformation. Our experts are ready
              to craft your perfect look.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="bg-pink-100 p-3 rounded-full text-xl">📍</div>
                <div>
                  <p className="font-semibold text-gray-800">Location</p>
                  <p className="text-gray-500">Bareilly, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-pink-100 p-3 rounded-full text-xl">📞</div>
                <div>
                  <p className="font-semibold text-gray-800">Call Us</p>
                  <p className="text-gray-500">+91 9899999999</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-pink-100 p-3 rounded-full text-xl">⏰</div>
                <div>
                  <p className="font-semibold text-gray-800">Working Hours</p>
                  <p className="text-gray-500">10:00 AM – 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - LUXURY CARD */}
          <div className="relative p-px rounded-3xl bg-linear-to-br from-pink-200 via-pink-400 to-pink-200">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-10 text-center shadow-2xl">

              <h3 className="text-2xl font-semibold mb-4">
                Book Your Luxury Experience
              </h3>

              <p className="text-gray-500 mb-8">
                Connect instantly on WhatsApp and reserve your premium slot with ease.
              </p>

              <a
                href="https://wa.me/919899999999?text=Hi,%20I%20want%20to%20book%20an%20appointment"
                className="block w-full bg-black text-white py-4 rounded-full text-lg font-semibold shadow-lg hover:scale-105 hover:bg-gray-900 transition duration-300"
              >
                Book Appointment on WhatsApp
              </a>

              {/* TRUST ELEMENTS */}
              <div className="mt-6 text-sm text-gray-400">
                ✨ Instant confirmation • Premium service • Trusted by 1000+ clients
              </div>
            </div>
          </div>
        </div>

        {/* EXTRA CTA STRIP */}
        <div className="mt-20 text-center">
          <p className="text-gray-600 mb-6 text-lg">
            Prefer calling? We’re happy to assist you.
          </p>
          <a
            href="tel:+919899999999"
            className="inline-block border border-black px-8 py-3 rounded-full hover:bg-black hover:text-white transition"
          >
            Call Now
          </a>
        </div>
      </section>

      <a href="https://wa.me/917668861953" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg hover:bg-green-600 flex items-center justify-center">
        <FaWhatsapp size={26} />
      </a>

      {/* FOOTER */}
      <footer className="bg-pink-600 text-white text-center py-4">
        <p>© 2026 Glow Beauty Salon. All rights reserved.</p>
      </footer>
    </div>
  );
}