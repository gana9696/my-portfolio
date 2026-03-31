import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// Ye sab resume se liya hai
const skillCategories = [
  {
    emoji: "⚛️",
    title: "Frontend Development",
    desc: "Building responsive and interactive user interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Next.js"],
  },
  {
    emoji: "🖥️",
    title: "Backend Development",
    desc: "Creating robust server-side applications and RESTful APIs.",
    skills: ["Node.js", "Express.js", "RESTful APIs"],
  },
  {
    emoji: "🗄️",
    title: "Database",
    desc: "Designing and managing databases for web applications.",
    skills: ["MongoDB", "SQL"],
  },
  {
    emoji: "🛠️",
    title: "Tools & DevOps",
    desc: "Essential tools I use daily for development and deployment.",
    skills: ["Git", "GitHub", "Vercel", "VS Code", "Postman"],
  },
  {
    emoji: "💻",
    title: "Programming Language",
    desc: "Core programming language with OOP concepts.",
    skills: ["Java"],
  },
  {
    emoji: "🤝",
    title: "Soft Skills",
    desc: "Skills that help me work effectively in a team.",
    skills: ["Problem Solving", "Team Collaboration", "Communication", "People Management"],
  },
];

function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 px-8"
      style={{ background: "#041f1a" }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-black text-white mb-3">
            My <span style={{ color: "#00b894" }}>Skills</span>
          </h2>
          <p className="text-white/40">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.05, delay: i * 0.008 }}
              whileHover={{ scale: 1.06, borderColor: "rgba(0,184,148,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="p-6 rounded-2xl border transition-all duration-300"
              style={{
                background: "#020c0a",
                borderColor: "rgba(0,184,148,0.15)",
              }}
            >
              {/* Icon + Title */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{category.emoji}</span>
                <h3 className="text-white font-bold text-lg leading-tight">
                  {category.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-white/40 text-sm mb-4 leading-relaxed">
                {category.desc}
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full font-medium border"
                    style={{
                      color: "#00b894",
                      borderColor: "rgba(0,184,148,0.3)",
                      background: "rgba(0,184,148,0.08)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;