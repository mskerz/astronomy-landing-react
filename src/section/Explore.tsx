import React from "react";
import "./style/section-bg.css";

const items = [
  {
    title: "Nebula",
    desc: "Wander into colorful clouds where stars are born. A nebula is a dream in space.",
    icon: "🌀",
  },
  {
    title: "Black Hole",
    desc: "Experience the mysteries of gravity. Where space and time collapse into the unknown.",
    icon: "🕳️",
  },
  {
    title: "Supernova",
    desc: "Feel the power of cosmic death — an explosion brighter than a galaxy.",
    icon: "💥",
  },
  {
    title: "Galaxy",
    desc: "Travel across vast star systems filled with wonder, chaos, and endless light.",
    icon: "🌌",
  },
];
function Explore() {
  return (
    <section
      id="services"
      className="relative bg-explore text-white h-screen scroll-mt-20 overflow-hidden"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Top & Bottom fade */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-gray-950 via-transparent z-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-gray-950 via-transparent z-20 pointer-events-none" />

      {/* Ambient glowing blur */}
      <div className="absolute -inset-10 blur-3xl opacity-20 bg-indigo-500/50 rounded-full z-10" />

      <div className="relative z-40 max-w-6xl mx-auto text-center flex flex-col items-center justify-center h-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Astronomy Explorer Hub
        </h2>
        <p className="text-gray-300 mb-12 max-w-2xl mx-auto text-lg">
          Dive into the wonders of the cosmos. Whether you're a dreamer,
          stargazer, or scientist — our universe welcomes you.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900 bg-opacity-70 rounded-xl p-6 shadow-lg hover:shadow-indigo-500/30 transition-all duration-300"
            >
              <div className="text-5xl mb-4" aria-hidden>{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-300 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(Explore); // Explore;
