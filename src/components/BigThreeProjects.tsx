interface Project {
  title: string;
  category: string;
  description: string;
  shortDescription: string;
  icon: string;
  tags: string[];
  liveDemo?: string;
  github?: string;
}

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    category: "What I Know",
    shortDescription: "Full-stack e-commerce solution with React, Node.js, and MongoDB",
    description: "A comprehensive e-commerce platform built with React for the frontend, Node.js and Express for the backend, and MongoDB for data persistence. Features include product filtering, shopping cart functionality, secure payment processing with Stripe, and an admin dashboard for managing inventory and orders.",
    icon: "🛒",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    liveDemo: "#",
    github: "#"
  },
  {
    title: "Real-Time Chat Application",
    category: "What I've Learned",
    shortDescription: "Real-time messaging platform using WebSockets, Express, and PostgreSQL",
    description: "A modern real-time messaging platform leveraging Socket.io and WebSockets for instant communication. Built with Express.js backend and PostgreSQL database, this application demonstrates my understanding of real-time communication protocols, user authentication, and scalable architecture patterns.",
    icon: "💬",
    tags: ["Socket.io", "React", "Express", "PostgreSQL"],
    liveDemo: "#",
    github: "#"
  },
  {
    title: "AI-Powered Task Manager",
    category: "What I Aspire To",
    shortDescription: "Intelligent task management system with Machine Learning and TensorFlow",
    description: "An ambitious project showcasing AI integration with machine learning for smart scheduling and priority suggestions. Built with Next.js frontend, Python backend with TensorFlow for ML models, this application represents my aspiration to build intelligent, AI-integrated solutions that enhance user productivity.",
    icon: "🤖",
    tags: ["Machine Learning", "Next.js", "TensorFlow", "Python"],
    liveDemo: "#",
    github: "#"
  }
];

export default function BigThreeProjects() {
  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 text-white border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Big Three</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Three projects that showcase my skills, growth, and ambitions
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-slate-700 rounded-xl p-8 hover:shadow-2xl hover:shadow-blue-500/20 transition transform hover:-translate-y-2 border border-slate-600 hover:border-blue-400 h-full flex flex-col"
            >
              {/* Icon */}
              <div className="text-6xl mb-6">{project.icon}</div>

              {/* Category Badge */}
              <div className="inline-block bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-semibold mb-4 w-fit">
                {project.category}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>

              {/* Short Description */}
              <p className="text-slate-300 text-sm font-medium mb-3 text-blue-300">
                {project.shortDescription}
              </p>

              {/* Full Description */}
              <p className="text-slate-300 mb-6 leading-relaxed text-sm sm:text-base flex-grow">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, i) => (
                  <span key={i} className="bg-slate-600 text-blue-300 px-3 py-1 rounded text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-4 border-t border-slate-600">
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    className="inline-block text-blue-400 hover:text-blue-300 font-semibold transition flex items-center gap-2"
                  >
                    <span>🌐 Live Demo</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    className="inline-block text-blue-400 hover:text-blue-300 font-semibold transition flex items-center gap-2"
                  >
                    <span>📂 GitHub</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl p-8 border border-blue-500/20">
          <h3 className="text-xl font-bold mb-3">🚀 More projects coming soon!</h3>
          <p className="text-slate-300">
            I'm continuously working on new projects to expand my portfolio and skill set. Check back regularly for updates on new applications, open-source contributions, and innovative solutions I'm building.
          </p>
        </div>
      </div>
    </section>
  );
}
