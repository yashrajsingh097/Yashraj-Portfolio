
import {
  Code2,
  BriefcaseBusiness,
  ArrowUp
} from "lucide-react";
import { motion } from "framer-motion";
import "./Footer.css";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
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

export default function Footer() {
  return (
    <footer className="footer">
      <motion.div
        className="footer-container"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.a
          href="#home"
          className="footer-logo"
          variants={item}
        >
          Yashraj<span>.</span>
        </motion.a>

        <motion.p variants={item}>
          Designed & Built by Yashraj Singh Mourya
        </motion.p>

        <motion.div className="footer-links" variants={container}>
          {[
            ["Home", "#home"],
            ["About", "#about"],
            ["Skills", "#skills"],
            ["Projects", "#projects"],
            ["Contact", "#contact"],
          ].map(([label, link]) => (
            <motion.a
              href={link}
              key={label}
              variants={item}
              whileHover={{ y: -3 }}
            >
              {label}
            </motion.a>
          ))}
        </motion.div>

        <motion.div className="footer-socials" variants={container}>
          <motion.a
            href="https://github.com/yashrajsingh097"
            target="_blank"
            rel="noreferrer"
            variants={item}
            whileHover={{ y: -4, scale: 1.08 }}
          >
            <Code2 size={19} />
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/yashraj-singh-mourya/"
            target="_blank"
            rel="noreferrer"
            variants={item}
            whileHover={{ y: -4, scale: 1.08 }}
          >
            <BriefcaseBusiness size={19} />
          </motion.a>

          <motion.a
            href="#home"
            variants={item}
            whileHover={{ y: -4, scale: 1.08 }}
          >
            <ArrowUp size={19} />
          </motion.a>
        </motion.div>

        <motion.div className="footer-bottom" variants={item}>
          © {new Date().getFullYear()} Yashraj Singh Mourya. All rights reserved.
        </motion.div>
      </motion.div>
    </footer>
  );
}
