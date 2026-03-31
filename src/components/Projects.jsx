import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Food Delivery Website",
    desc: "A dynamic food ordering app with category filtering, real-time search, and Redux-powered cart management with sliding sidebar.",
    tags: ["React JS", "Tailwind CSS", "Redux"],
    category: "Frontend",
    period: "Nov 2024 – Dec 2024",
    // Actual screenshot image — public folder mein rakho: food.png
    image: "/foodweb.png",
    points: [
      "Category filtering — Breakfast, Soup, Pasta, Pizza, Burgers",
      "Live search bar jo instantly dishes filter kare",
      "Redux se cart management aur total price calculation",
    ],
    live: "https://gana9696.github.io/food_delivery_website/",
    github: "https://github.com/gana9696/food_delivery_website",
  },
  {
    id: 2,
    title: "Course Selling Website",
    desc: "Full-stack MERN app with JWT auth, payment gateway, role-based access control for Admin and User flows.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    category: "Full Stack",
    period: "Feb 2025 – Mar 2025",
    // Actual screenshot image — public folder mein rakho: course.png
    image: "/course.png",
    points: [
      "JWT-based secure authentication & authorization",
      "Payment gateway integration for course purchases",
      "Role-based access control (Admin / User)",
    ],
    live: "https://course-hub-cw5o.vercel.app",
    github: "https://github.com/gana9696/CourseHub",
  },
];

const filters = ["All", "Frontend", "Full Stack"];

function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 px-8"
      style={{ background: "#020c0a" }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.05 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-black text-white mb-3">
            My <span style={{ color: "#00b894" }}>Projects</span>
          </h2>
          <p className="text-white/40">Things I've built so far</p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.10, delay: 0.6 }}
          className="flex justify-center gap-3 mb-12"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-300"
              style={{
                background: active === f ? "#00b894" : "rgba(0,184,148,0.08)",
                color: active === f ? "white" : "#00b894",
                border: "1px solid rgba(0,184,148,0.3)",
              }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.2, delay: 0.3 + i * 0.02 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border overflow-hidden"
              style={{
                background: "#041f1a",
                borderColor: "rgba(0,184,148,0.15)",
              }}
            >

              {/* Project Screenshot Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top"
                />
                {/* Dark overlay on image */}
                <div
                  className="absolute inset-0"
                  style={{ background: "rgba(2,12,10,0.35)" }}
                />
                {/* Category badge on image */}
                <span
                  className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full"
                  style={{ background: "#00b894", color: "white" }}
                >
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">

                {/* Period */}
                <p className="text-xs mb-2" style={{ color: "#00b894" }}>
                  {project.period}
                </p>

                {/* Title */}
                <h3 className="text-white font-black text-xl mb-2">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {project.desc}
                </p>

                {/* Bullet Points */}
                <ul className="mb-5 flex flex-col gap-1.5">
                  {project.points.map((pt) => (
                    <li key={pt} className="text-white/40 text-xs flex gap-2">
                      <span style={{ color: "#00b894" }}>▸</span>
                      {pt}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full border font-medium"
                      style={{
                        color: "#00b894",
                        borderColor: "rgba(0,184,148,0.3)",
                        background: "rgba(0,184,148,0.08)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:opacity-80"
                    style={{ background: "#00b894" }}
                  >
                    🚀 Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 hover:bg-white/5"
                    style={{
                      color: "white",
                      borderColor: "rgba(0,184,148,0.3)",
                    }}
                  >
                    {/* GitHub icon */}
                    <span className="flex items-center justify-center gap-2">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      GitHub
                    </span>
                  </a>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;