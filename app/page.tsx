"use client"

import { Github, Linkedin, Mail, ExternalLink, Phone, MessageCircle } from "lucide-react"
import cassiano from "../public/cassiano_photo.png"
import Image from "next/image"



export default function Home() {
  return (
    <main className="w-full">
      <section className="bg-slate-900 text-white py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 p-1">
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                <Image
                  src={cassiano}
                  alt="Cassiano Melo"
                  width={96}
                  height={96}
                  className="rounded-full object-cover"
                />
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Full Stack Developer</h1>
          <p className="text-xl text-slate-300 mb-8">Building systems that solve real problems</p>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-12">
            <a href="https://github.com/Cassiano-DEV999" className="text-slate-400 hover:text-white transition" aria-label="GitHub">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/cassiano-melo-679938326/" className="text-slate-400 hover:text-white transition" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:cassianomeloprofissional@gmail.com"
              className="text-slate-400 hover:text-white transition"
            >
              <Mail size={24} />
            </a>

            <a
              href="https://wa.me/5515991302323"
              className="text-slate-400 hover:text-white transition"
            >
              <MessageCircle size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-slate-900">Hey!</h2>
          <div className="space-y-4 text-slate-700 text-lg leading-relaxed">
            <p>
              I'm a Computer Science student and full-stack developer at the Municipal Government of Votorantim, Brazil.
              I specialize in building complete systems that address real-world challenges and improve organizational
              efficiency.
            </p>
            <p>
              My primary tech stack includes Java Spring Boot and React for long-term projects, with a secondary focus
              on Node.js with Fastify for agile development. I've also developed expertise in Docker and
              containerization for both development and production environments.
            </p>
            <p>
              Since joining Votorantim in April 2025, I've developed multiple complete systems from scratch that solve
              critical departmental needs across different city secretariats. I'm passionate about creating scalable,
              maintainable solutions with strong architecture and modern development practices.
            </p>
            <p>Feel free to get in touch or check out my work below!</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="bg-slate-900 py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4 text-center">Portfolio</h2>
          <p className="text-slate-400 text-center mb-12">My top projects</p>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Helpdesk Project */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-lg text-white hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-3">IT Helpdesk System</h3>
              <p className="mb-4 text-blue-100">
                Complete ITSM-style ticketing system for managing IT support requests across all city departments with
                real-time dashboards and multi-tenant architecture.
              </p>
              <div className="mb-4">
                <p className="text-sm text-blue-200 font-semibold mb-2">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-blue-500 px-2 py-1 rounded">Java Spring Boot</span>
                  <span className="text-xs bg-blue-500 px-2 py-1 rounded">Spring Security</span>
                  <span className="text-xs bg-blue-500 px-2 py-1 rounded">Spring AOP</span>
                  <span className="text-xs bg-blue-500 px-2 py-1 rounded">Docker</span>
                  <span className="text-xs bg-blue-500 px-2 py-1 rounded">React</span>
                </div>
              </div>
            </div>

            {/* SPI Project */}
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-6 rounded-lg text-white hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-3">Real Estate Property System</h3>
              <p className="mb-4 text-emerald-100">
                CRUD system helping prosecutors locate lands and properties requiring audit. Streamlines legal
                documentation and property management workflows.
              </p>
              <div className="mb-4">
                <p className="text-sm text-emerald-200 font-semibold mb-2">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-emerald-500 px-2 py-1 rounded">Node.js</span>
                  <span className="text-xs bg-emerald-500 px-2 py-1 rounded">Fastify</span>
                  <span className="text-xs bg-emerald-500 px-2 py-1 rounded">React</span>
                  <span className="text-xs bg-emerald-500 px-2 py-1 rounded">Docker</span>
                  <span className="text-xs bg-emerald-500 px-2 py-1 rounded">PostgreSQL</span>
                </div>
              </div>
            </div>

            {/* Cemetery Control Project */}
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-6 rounded-lg text-white hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-3">Cemetery Control System</h3>
              <p className="mb-4 text-purple-100">
                Management system for the Public Services Department tracking burial records, maintenance, and
                administrative documentation.
              </p>
              <div className="mb-4">
                <p className="text-sm text-purple-200 font-semibold mb-2">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-purple-500 px-2 py-1 rounded">Node.js</span>
                  <span className="text-xs bg-purple-500 px-2 py-1 rounded">React</span>
                  <span className="text-xs bg-purple-500 px-2 py-1 rounded">Docker</span>
                  <span className="text-xs bg-purple-500 px-2 py-1 rounded">MySQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="bg-white py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-slate-900">Experience</h2>

          <div className="space-y-8">
            {/* Current */}
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-2xl font-bold text-slate-900">Full Stack Developer</h3>
              <p className="text-slate-600 font-semibold">Municipal Government of Votorantim • April 2025 - Present</p>
              <p className="text-slate-700 mt-2">
                Developing complete systems solving real organizational problems across multiple city departments.
                Architecting scalable applications with Java Spring Boot and modern frontend technologies.
              </p>
            </div>

            {/* Previous */}
            <div className="border-l-4 border-slate-300 pl-6">
              <h3 className="text-2xl font-bold text-slate-900">Technical Support & Administrative Roles</h3>
              <p className="text-slate-600 font-semibold">Various positions • 2024 - 2025</p>
              <ul className="list-disc list-inside text-slate-700 mt-2 space-y-1">
                <li>Technical Support at Farma Ponte (4 months)</li>
                <li>Citizen Service Representative at Casa do Cidadão, Sorocaba (5 months)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-slate-50 py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-slate-900">Skills & Technologies</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Backend</h3>
              <ul className="space-y-2 text-slate-700">
                <li>✓ Java Spring Boot</li>
                <li>✓ Spring Security & Spring Data JPA</li>
                <li>✓ Spring AOP for logging & monitoring</li>
                <li>✓ Node.js & Fastify</li>
                <li>✓ RESTful API Design</li>
                <li>✓ Multi-tenant Architecture</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">DevOps & Tools</h3>
              <ul className="space-y-2 text-slate-700">
                <li>✓ Docker & Docker Compose</li>
                <li>✓ Development & Production Environments</li>
                <li>✓ Git & Version Control</li>
                <li>✓ Database Management</li>
                <li>✓ System Architecture & Design</li>
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Frontend</h3>
            <ul className="space-y-2 text-slate-700">
              <li>✓ React</li>
              <li>✓ Modern JavaScript/TypeScript</li>
              <li>✓ Responsive Design</li>
              <li>✓ UI/UX Implementation</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="bg-slate-900 text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Let's work together</h2>
          <p className="text-slate-400 mb-6">I'm always interested in hearing about new projects and opportunities.</p>

          <div className="flex justify-center gap-6 mb-8">
            <a
              href="mailto:cassianomeloprofissional@gmail.com"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
            >
              <Mail size={20} />
              Get in Touch
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <a href="https://github.com/Cassiano-DEV999" className="text-slate-400 hover:text-white transition">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/cassiano-melo-679938326/" className="text-slate-400 hover:text-white transition">
              LinkedIn
            </a>
          </div>

          <p className="text-slate-500 mt-8 text-sm">© 2025 Full Stack Developer. Crafted with passion.</p>
        </div>
      </section>
    </main>
  )
}
