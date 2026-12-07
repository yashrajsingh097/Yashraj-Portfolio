
import {
  Mail,
  BriefcaseBusiness,
  Code2,
  ArrowUpRight
} from "lucide-react";
import { motion } from "framer-motion";
import "./Contact.css";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="contact-container"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.span className="section-tag" variants={item}>
          GET IN TOUCH
        </motion.span>

        <motion.h2 variants={item}>
          Let's Build Something <span>Great Together.</span>
        </motion.h2>

        <motion.p variants={item}>
          I'm always open to discussing new opportunities,
          projects, and collaborations.
        </motion.p>

        <motion.a
          href="mailto:yashrajsinghmourya85@gmail.com"
          className="contact-btn"
          variants={item}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Say Hello <ArrowUpRight size={18} />
        </motion.a>

        <motion.div className="contact-socials" variants={container}>
          <motion.a
            href="https://github.com/yashrajsingh097"
            target="_blank"
            rel="noreferrer"
            variants={item}
            whileHover={{ y: -4 }}
          >
            <Code2 size={20} /> GitHub
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/yashraj-singh-mourya-4247a6364/"
            target="_blank"
            rel="noreferrer"
            variants={item}
            whileHover={{ y: -4 }}
          >
            <BriefcaseBusiness size={20} /> LinkedIn
          </motion.a>

          <motion.a
            href="mailto:yashrajsinghmourya85@gmail.com"
            variants={item}
            whileHover={{ y: -4 }}
          >
            <Mail size={20} /> Email
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
