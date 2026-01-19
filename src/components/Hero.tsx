export default function Hero() {
  return (
    <section id="hero" className="min-h-[80vh] md:min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-800 text-white flex items-center justify-center px-4 py-32 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Profile Avatar */}
        <div className="mb-12 flex justify-center">
          <div className="w-28 h-28 sm:w-36 sm:h-36 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center text-6xl sm:text-7xl shadow-2xl">
            ?????
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Sean Alvizo</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl text-slate-300 mb-8">
          A passionate developer building elegant solutions to complex problems
        </p>

        {/* Description */}
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-14 leading-relaxed">
          I'm committed to crafting responsive, user-centric applications with modern technologies. 
          Here you'll find my best work showcasing my skills, growth, and aspirations.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition transform hover:scale-105 text-white"
          >
            View My Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-slate-900 rounded-lg font-semibold transition"
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
