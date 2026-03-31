import { motion } from "framer-motion";

 function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-8"
      style={{ background: "#020c0a" }}
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-16">

        {/* LEFT SIDE: Text */}
        <div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[#00b894] text-sm font-semibold mb-4"
          >
            ● Open to Opportunities
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#00b894] text-2xl font-semibold mb-1"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-6xl font-black text-white mb-4"
          >
            Ganesh Gupt
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-white/60 text-xl mb-5"
          >
            Web Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-white/50 text-base leading-relaxed max-w-md mb-8"
          >
            I build modern web applications using React, Node.js and MongoDB.
            Passionate about clean code and great user experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex gap-4"
          >
            <a
              href="#projects"
              className="px-6 py-3 rounded-full font-bold text-white text-sm"
              style={{ background: "#00b894" }}
            >
              View My Work
            </a>
            <a
            href="/Resume.pdf"
            target="_blank"
            className="px-6 py-3 rounded-full font-bold text-white text-sm border border-white/20"
            >
              My Resume
            </a>
          </motion.div>

        </div>

        {/* RIGHT SIDE: Photo + Motion */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex justify-center items-center relative"
          style={{ height: "400px" }}
        >

          {/* Rotating dashed ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute rounded-full border-2 border-dashed"
            style={{
              width: "320px",
              height: "320px",
              borderColor: "rgba(0,184,148,0.3)",
            }}
          />

          {/* Floating photo circle */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            <div
              className="w-64 h-64 rounded-full border-4 flex items-center justify-center"
              style={{
                borderColor: "#00b894",
                background: "#041f1a",
                boxShadow: "0 0 60px rgba(0,184,148,0.3)",
              }}
            >
              {/* Apni photo lagani ho to:
                  1. public/profile.jpg mein rakho
                  2. Neeche ki div hatao
                  3. Ye add karo:
                  <img src="/profile.jpg" alt="Ganesh" className="w-full h-full object-cover rounded-full" />
              */}
              <div className="text-center">
                <img src="/image.jpg" alt="" className="w-full h-full object-cover rounded-full"/>
              </div>
            </div>
          </motion.div>

          {/* Badge — bottom left */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: "spring" }}
            className="absolute bottom-6 left-0 flex items-center gap-3 px-4 py-2.5 rounded-2xl border"
            style={{
              background: "rgba(4,31,26,0.95)",
              borderColor: "rgba(0,184,148,0.25)",
            }}
          >
            <span className="text-2xl">💻</span>
            <div>
              <p className="text-white/40 text-xs">Role</p>
              <p className="text-white text-sm font-bold">MERN Developer</p>
            </div>
          </motion.div>

          {/* Badge — top right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, type: "spring" }}
            className="absolute top-6 right-0 flex items-center gap-3 px-4 py-2.5 rounded-2xl border"
            style={{
              background: "rgba(4,31,26,0.95)",
              borderColor: "rgba(0,184,148,0.25)",
            }}
          >
            <span className="text-2xl">🎓</span>
            <div>
              <p className="text-white/40 text-xs">B.Tech CS</p>
              <p className="text-white text-sm font-bold">2022 – 2026</p>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}


export default Hero