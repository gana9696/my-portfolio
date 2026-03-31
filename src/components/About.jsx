import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

// Ye cards About section ke neeche dikhenge
const cards = [
  {
    emoji: "💡",
    title: "Innovative",
    desc: "I love solving problems with creative solutions.",
  },
  {
    emoji: "🎨",
    title: "Design Oriented",
    desc: "Clean UI and great user experience matter to me.",
  },
  {
    emoji: "⚡",
    title: "Fast Learner",
    desc: "I pick up new technologies quickly and efficiently.",
  },
];

function About() {
  // useRef = is element ko track karna hai
  const ref = useRef(null);

  // useInView = jab element screen pe aaye tab true ho jaata hai
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-8"
      style={{ background: "#020c0a" }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-black text-white mb-3">
            About <span style={{ color: "#00b894" }}>Me</span>
          </h2>
          <p className="text-white/40">
            Get to know more about my background and passion
          </p>
        </motion.div>

        {/* Main Content — Photo left, Text right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">

          {/* LEFT: Photo */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-2xl overflow-hidden"
          style={{
            border: "1px solid rgba(0,184,148,0.2)",
            height: "400px",
          }}
        >
          <img
            src="/image2.jpg"
            alt="Ganesh Gupt"
            className="w-full h-full object-cover"
          />
        </motion.div>

          {/* RIGHT: Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-2xl font-black text-white mb-4">
              Introduction
            </h3>

            <p className="text-white/60 leading-relaxed mb-4">
              I'm a passionate web developer and a B.Tech Computer Science
              student at NIET, graduating in 2026. I started with basic HTML/CSS
              and have grown into building full-stack web apps with the MERN stack.
            </p>

            <p className="text-white/60 leading-relaxed mb-6">
              When I'm not coding, I explore new technologies, contribute to
              projects, and keep learning every day. I believe in writing clean,
              scalable code that solves real problems.
            </p>

            {/* Info items */}
            <div className="flex flex-col gap-3">

              <div className="flex items-center gap-3">
                <span style={{ color: "#00b894" }}>📍</span>
                <p className="text-white/70 text-sm">Greater Noida, India</p>
              </div>

              <div className="flex items-center gap-3">
                <span style={{ color: "#00b894" }}>📧</span>
                <p className="text-white/70 text-sm">gkasaudhan96@gmail.com</p>
              </div>

              <div className="flex items-center gap-3">
                <span style={{ color: "#00b894" }}>📞</span>
                <p className="text-white/70 text-sm">+91 9696097185</p>
              </div>

              <div className="flex items-center gap-3">
                <span style={{ color: "#00b894" }}>🎓</span>
                <p className="text-white/70 text-sm">B.Tech CS — NIET (2022–2026)</p>
              </div>

            </div>

          </motion.div>
        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="p-6 rounded-2xl border"
              style={{
                background: "#041f1a",
                borderColor: "rgba(0,184,148,0.15)",
              }}
            >
              <p className="text-3xl mb-3">{card.emoji}</p>
              <h4 className="text-white font-bold mb-2">{card.title}</h4>
              <p className="text-white/50 text-sm">{card.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;