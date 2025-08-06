import React from "react";
import "./style/section-bg.css";

const communityVoices = [
  {
    quote:
      "I’ve finally found a place where space lovers gather. It feels like home among the stars.",
    name: "Sarah K.",
    role: "Deep Sky Sketcher",
  },
  {
    quote:
      "Sharing my telescope captures and learning from others here is the best part of my week.",
    name: "Mark D.",
    role: "Backyard Astronomer",
  },
  {
    quote:
      "As a teacher, I bring my students here to explore beyond the textbook. This hub sparks curiosity.",
    name: "Lena A.",
    role: "Science Educator",
  },
];
 function Community() {
  return (
    <section
      id="community"
      className="relative min-h-screen bg-community  py-20 px-4 scroll-mt-20 overflow-hidden"
    >
      {/* Overlay darken */}

      {/* Top fade (ทำให้กลืนกับ Hero ด้านบน) */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-gray-950 via-transparent pointer-events-none z-20" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-gray-950 via-transparent pointer-events-none z-20" />

      {/* Glow Blur Outside */}
      <div className="absolute -inset-10 blur-3xl opacity-20 bg-indigo-500/50 rounded-full z-0" />

      <div className="relative z-40 max-w-6xl mx-auto text-center flex flex-col items-center justify-center h-full">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white">
          Voices from Our Star Community
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Community Voice 1 */}
          {communityVoices.map((voice, index) => (
            <div
              key={index}
              className="bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-indigo-500/20 transition"
            >
              <p className="text-gray-300 mb-4 italic">{voice.quote}</p>
              <div className="text-sm text-indigo-300 font-medium">
                — {voice.name}, {voice.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default React.memo(Community);