import React from "react";
import "./style/section-bg.css";

  function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-hero bg-cover bg-center flex items-center justify-center overflow-hidden"
    >
      {/* Overlay background darken */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-gray-950 via-transparent pointer-events-none z-20" />

      {/* Glow Blur Outside */}
      <div className="absolute -inset-10 blur-3xl opacity-20 bg-indigo-400 rounded-full z-0" />

      {/* Content */}
      <div className="relative z-30 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight drop-shadow-xl">
          Explore the Cosmos
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-md mx-auto">
          Dive into the mysteries of the universe and uncover the beauty of astronomy.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-md font-semibold transition shadow-lg shadow-indigo-500/30">
            Get Started
          </button>
          <button className="border border-gray-300 hover:border-white text-white px-6 py-3 rounded-md transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

export default React.memo(Hero); // ✅ wrap ด้วย React.memo
