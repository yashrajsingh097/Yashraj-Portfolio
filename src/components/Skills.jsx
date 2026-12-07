
import "./Skills.css";
import {
  Monitor,
  Server,
  Database,
  Wrench
} from "lucide-react";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: <Monitor size={23} />,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Redux Toolkit", "Bootstrap"]
  },
  {
    title: "Backend Development",
    icon: <Server size={23} />,
    skills: ["Node.js", "Express.js", "REST APIs", "EJS"]
  },
  {
    title: "Database",
    icon: <Database size={23} />,
    skills: ["MongoDB", "MySQL"]
  },
  {
    title: "Tools & Technologies",
    icon: <Wrench size={23} />,
    skills: ["Git", "GitHub", "VS Code", "Postman"]
  }
];

const cardContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18
    }
  }
};

const cardItem = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="section-label">WHAT I WORK WITH</span>
          <h2>My <span>Skills.</span></h2>
          <p>Technologies and tools I use to build web applications.</p>
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={cardContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skillGroups.map((group) => (
            <motion.div
              className="skill-card"
              key={group.title}
              variants={cardItem}
            >
              <div className="skill-card-heading">
                <div className="skill-icon">{group.icon}</div>
                <h3>{group.title}</h3>
              </div>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

