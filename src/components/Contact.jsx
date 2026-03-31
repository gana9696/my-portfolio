import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const contactInfo = [
  {
    emoji: "📧",
    label: "Email",
    value: "gkasaudhan96@gmail.com",
    href: "mailto:gkasaudhan96@gmail.com",
  },
  {
    emoji: "📞",
    label: "Phone",
    value: "+91 9696097185",
    href: "tel:+919696097185",
  },
  {
    emoji: "📍",
    label: "Location",
    value: "Greater Noida, India",
    href: "https://www.google.com/maps/@28.4782286,77.5046096,14z?entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D",
  },
];

function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  // Input change handle karna
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Form submit handle karna
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("https://formspree.io/f/xlgojznn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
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
            Get In <span style={{ color: "#00b894" }}>Touch</span>
          </h2>
          <p className="text-white/40">
           I'm a fresher actively looking for opportunities!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* LEFT — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <p className="text-white/60 leading-relaxed">
              I'm a fresher passionate about web development and actively
              seeking my first opportunity. If you're hiring or have a project
              where I can contribute and grow — I'd love to hear from you!
            </p>

            {/* Info Cards */}
            {contactInfo.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300"
                style={{
                  background: "#020c0a",
                  borderColor: "rgba(0,184,148,0.15)",
                }}
              >
                <span className="text-2xl">{item.emoji}</span>
                <div>
                  <p className="text-white/40 text-xs">{item.label}</p>
                  <p className="text-white font-semibold text-sm">{item.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="flex gap-4 mt-2"
            >
              <a
                href="https://github.com/gana9696"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 rounded-full text-sm font-bold border transition-all duration-300"
                style={{
                  color: "#00b894",
                  borderColor: "rgba(0,184,148,0.3)",
                  background: "rgba(0,184,148,0.08)",
                }}
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 rounded-full text-sm font-bold border transition-all duration-300"
                style={{
                  color: "#00b894",
                  borderColor: "rgba(0,184,148,0.3)",
                  background: "rgba(0,184,148,0.08)",
                }}
              >
                LinkedIn
              </a>
            </motion.div>

          </motion.div>

          {/* RIGHT — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-8 rounded-2xl border"
            style={{
              background: "#020c0a",
              borderColor: "rgba(0,184,148,0.15)",
            }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Name */}
              <div>
                <label className="text-white/50 text-xs mb-1.5 block">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Ganesh Gupt"
                  className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none border transition-all duration-300"
                  style={{
                    background: "#041f1a",
                    borderColor: "rgba(0,184,148,0.2)",
                    caretColor: "#00b894",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(0,184,148,0.6)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(0,184,148,0.2)")
                  }
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-white/50 text-xs mb-1.5 block">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="example@email.com"
                  className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none border transition-all duration-300"
                  style={{
                    background: "#041f1a",
                    borderColor: "rgba(0,184,148,0.2)",
                    caretColor: "#00b894",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(0,184,148,0.6)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(0,184,148,0.2)")
                  }
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-white/50 text-xs mb-1.5 block">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none border transition-all duration-300 resize-none"
                  style={{
                    background: "#041f1a",
                    borderColor: "rgba(0,184,148,0.2)",
                    caretColor: "#00b894",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(0,184,148,0.6)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(0,184,148,0.2)")
                  }
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 rounded-xl font-bold text-white text-sm transition-all duration-300"
                style={{
                  background: status === "sending" ? "rgba(0,184,148,0.5)" : "#00b894",
                }}
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </motion.button>

              {/* Success / Error Message */}
              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm font-semibold"
                  style={{ color: "#00b894" }}
                >
                  Message sent successfully! I'll get back to you soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm font-semibold text-red-400"
                >
                  Something went wrong. Please try again.
                </motion.p>
              )}

            </form>
          </motion.div>
          
           {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-20 pt-8 border-t"
          style={{ borderColor: "rgba(0,184,148,0.1)" }}
        >
          <p className="text-white/20 text-sm">
            © 2026 Ganesh Gupt · Built with React & Tailwind
          </p>
        </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;