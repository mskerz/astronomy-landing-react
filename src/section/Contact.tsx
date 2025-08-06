import React from "react";
import "./style/section-bg.css";

function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-contact text-white py-32 px-4 scroll-mt-20 overflow-hidden"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-0" />

      {/* Fade Top & Bottom */}
      {/* Top & Bottom fade */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-gray-950 via-transparent z-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-gray-950 via-transparent z-20 pointer-events-none" />

      {/* Glowing ambient blur */}
      <div className="absolute -inset-10 blur-[160px] opacity-30 bg-indigo-500/70 rounded-full z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Get in Touch
        </h2>

        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm text-gray-300 mb-2">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm text-gray-300 mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              required
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-md font-semibold transition"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default React.memo(Contact);
