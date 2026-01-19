interface Technology {
  name: string;
  icon: string;
  level: string;
  description: string;
  accomplishment: string;
}

const technologies: Technology[] = [
  {
    name: "Next.js & React",
    icon: "⚛️",
    level: "Advanced",
    description: "Building modern, fast, and scalable web applications with server-side rendering and static generation",
    accomplishment: "Built multiple full-stack applications with advanced patterns and performance optimization"
  },
  {
    name: "TypeScript",
    icon: "📘",
    level: "Intermediate",
    description: "Writing type-safe JavaScript code to build more reliable and maintainable applications",
    accomplishment: "Implementing complex type systems and leveraging TypeScript for production applications"
  },
  {
    name: "Tailwind CSS",
    icon: "🎨",
    level: "Advanced",
    description: "Creating beautiful, responsive designs with utility-first CSS framework",
    accomplishment: "Designing pixel-perfect responsive interfaces with custom Tailwind configurations"
  },
  {
    name: "Node.js & Express",
    icon: "🟢",
    level: "Intermediate",
    description: "Developing robust backend services and RESTful APIs with Express.js",
    accomplishment: "Building scalable server applications with authentication, validation, and database integration"
  },
  {
    name: "Database Design",
    icon: "🗄️",
    level: "Intermediate",
    description: "Working with SQL and NoSQL databases like PostgreSQL and MongoDB",
    accomplishment: "Designing efficient schemas and implementing complex queries for data management"
  },
  {
    name: "Web Performance",
    icon: "⚡",
    level: "Beginner",
    description: "Optimizing web applications for speed, SEO, and user experience",
    accomplishment: "Learning performance metrics, lazy loading, and image optimization techniques"
  }
];

export default function CurrentlyLearning() {
  return (
    <section id="learning" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 text-white border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Currently <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Learning</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Technologies and skills I'm actively studying and mastering
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-lg p-7 border border-slate-700 hover:border-blue-400 transition group hover:shadow-lg hover:shadow-blue-500/10"
            >
              {/* Icon and Title */}
              <div className="flex items-start justify-between mb-5">
                <div className="text-4xl">{tech.icon}</div>
                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                  {tech.level}
                </span>
              </div>

              {/* Name */}
              <h3 className="text-xl font-bold mb-3">{tech.name}</h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                {tech.description}
              </p>

              {/* Accomplishment */}
              <p className="text-slate-300 text-sm font-medium mb-5 text-emerald-400 border-l-2 border-emerald-400 pl-3">
                ✓ {tech.accomplishment}
              </p>

              {/* Progress Bar */}
              <div className="mt-4 w-full bg-slate-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    tech.level === 'Advanced' ? 'w-4/5 bg-green-500' :
                    tech.level === 'Intermediate' ? 'w-3/5 bg-blue-500' :
                    'w-2/5 bg-yellow-500'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Learning Path */}
        <div className="mt-20 bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl p-10 border border-slate-700 mb-20">
          <h3 className="text-2xl font-bold mb-8">📚 My Learning Path</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🎯</span>
                <h4 className="text-blue-400 font-bold text-lg">Current Focus</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Next.js optimization techniques, cloud deployment strategies, and system design patterns. Actively building production-grade applications with advanced performance considerations.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🚀</span>
                <h4 className="text-blue-400 font-bold text-lg">Next Goals</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Cloud deployment (AWS, Vercel), DevOps practices, and GraphQL implementation. Working towards becoming a full-stack architect with deep infrastructure knowledge.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🌟</span>
                <h4 className="text-blue-400 font-bold text-lg">Long-Term Vision</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Machine learning integration, AI-powered applications, and cloud-native development. Building intelligent systems that solve complex problems at scale.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
