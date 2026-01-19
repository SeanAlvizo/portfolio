export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Contact Section */}
        <div className="mb-20">
          <h3 className="text-white text-3xl font-bold mb-4">💼 Let's Connect!</h3>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl leading-relaxed">
            Have a project in mind? Let's collaborate and build something amazing together. I'm always excited to explore new opportunities and create innovative solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:sean@example.com"
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              📧 Get In Touch
            </a>
            <a
              href="#projects"
              className="inline-block border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-slate-900 px-8 py-3 rounded-lg font-semibold transition"
            >
              🚀 View My Work
            </a>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="mb-20 bg-slate-900 rounded-xl p-10 border border-slate-800">
          <h4 className="text-white text-2xl font-bold mb-8">🌐 Follow Me</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-slate-800 rounded-lg hover:bg-slate-700 transition group"
            >
              <span className="text-3xl">💻</span>
              <div className="flex-grow">
                <p className="text-white font-semibold">GitHub</p>
                <p className="text-slate-400 text-xs">@yourusername</p>
              </div>
              <span className="text-slate-400 group-hover:text-blue-400 transition text-xl">→</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-slate-800 rounded-lg hover:bg-slate-700 transition group"
            >
              <span className="text-3xl">🔗</span>
              <div className="flex-grow">
                <p className="text-white font-semibold">LinkedIn</p>
                <p className="text-slate-400 text-xs">Connect with me</p>
              </div>
              <span className="text-slate-400 group-hover:text-blue-400 transition text-xl">→</span>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-slate-800 rounded-lg hover:bg-slate-700 transition group"
            >
              <span className="text-3xl">𝕏</span>
              <div className="flex-grow">
                <p className="text-white font-semibold">Twitter</p>
                <p className="text-slate-400 text-xs">@yourhandle</p>
              </div>
              <span className="text-slate-400 group-hover:text-blue-400 transition text-xl">→</span>
            </a>
            <a
              href="https://dev.to"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-slate-800 rounded-lg hover:bg-slate-700 transition group"
            >
              <span className="text-3xl">📝</span>
              <div className="flex-grow">
                <p className="text-white font-semibold">Dev.to</p>
                <p className="text-slate-400 text-xs">Read my posts</p>
              </div>
              <span className="text-slate-400 group-hover:text-blue-400 transition text-xl">→</span>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 py-12 mb-12">
          <p className="text-center text-slate-500 text-sm">
            © {currentYear} Sean Alvizo. All rights reserved. Built with ❤️ using Next.js and Tailwind CSS.
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          <div>
            <h4 className="text-white font-bold mb-5 text-lg">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <a href="#hero" className="hover:text-blue-400 transition text-slate-400 flex items-center gap-2">
                  <span>↑</span> Home
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-blue-400 transition text-slate-400 flex items-center gap-2">
                  <span>📦</span> Projects
                </a>
              </li>
              <li>
                <a href="#learning" className="hover:text-blue-400 transition text-slate-400 flex items-center gap-2">
                  <span>📚</span> Learning
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-5 text-lg">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-blue-400 transition text-slate-400 flex items-center gap-2">
                  <span>📄</span> Resume/CV
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition text-slate-400 flex items-center gap-2">
                  <span>✍️</span> Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-400 transition text-slate-400 flex items-center gap-2">
                  <span>💬</span> Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-5 text-lg">Connect</h4>
            <ul className="space-y-3">
              <li>
                <a href="https://github.com" className="hover:text-blue-400 transition text-slate-400 flex items-center gap-2">
                  <span>💻</span> GitHub
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" className="hover:text-blue-400 transition text-slate-400 flex items-center gap-2">
                  <span>🔗</span> LinkedIn
                </a>
              </li>
              <li>
                <a href="https://twitter.com" className="hover:text-blue-400 transition text-slate-400 flex items-center gap-2">
                  <span>𝕏</span> Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
