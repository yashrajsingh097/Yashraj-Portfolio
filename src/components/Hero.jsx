
import "./Hero.css";
import {
  ArrowUpRight,
  Download,
  Code2,
  BriefcaseBusiness
} from "lucide-react";  
import { motion } from "framer-motion";
import { fadeUp, fadeIn } from "../utils/Animation";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <span className="hero-tag">
          <span className="status-dot"></span>
          Available for Opportunities
        </span>

        <h1>
          Hi, I'm <span>Yashraj</span>
          <br />
          Singh Mourya.
        </h1>

        <h2>
          MERN Stack Developer <span>&</span> Frontend Enthusiast
        </h2>

        <p>
          I build modern, responsive and user-friendly web applications.
          Passionate about turning ideas into meaningful digital experiences
          through clean code and creative problem-solving.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects <ArrowUpRight size={18} />
          </a>

          <a href="/resume.pdf" download className="secondary-btn">
            Download Resume <Download size={18} />
          </a>
        </div>

        <div className="hero-socials">
  <a href="https://github.com/yashrajsingh097" target="_blank" rel="noreferrer">
    <Code2 size={20} />
  </a>

  <a href="https://www.linkedin.com/in/yashraj-singh-mourya/" target="_blank" rel="noreferrer">
    <BriefcaseBusiness size={20} />
  </a>
</div>
      </motion.div>

      <motion.div
        className="hero-visual"
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <div className="visual-card">
          <div className="visual-top">
            <span></span><span></span><span></span>
          </div>

          <div className="code-content">
            <p><span>const</span> developer = {"{"}</p>
            <p className="indent">name: <b>"Yashraj"</b>,</p>
            <p className="indent">role: <b>"MERN Developer"</b>,</p>
            <p className="indent">passion: <b>"Building Web Apps"</b>,</p>
            <p className="indent">learning: <b>"Always"</b></p>
            <p>{"}"}</p>
          </div>
          <div className="visual-footer">Building something meaningful. ✨</div>
        </div>
        <motion.div
          className="floating-badge"
          animate={{ y: [0, -10, 0] }}
          transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
         }}
        >
          React.js ⚛️
        </motion.div>
      </motion.div>
    </section>
  );
}
