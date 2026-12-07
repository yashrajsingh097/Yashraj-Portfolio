
import "./Projects.css";
import { Code2, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    title: "React Redux Todo App",
    category: "Frontend Development",
    description:
      "A modern task management application built with React and Redux Toolkit. Users can add, delete and mark tasks as completed.",
    tech: ["React.js", "Redux Toolkit", "CSS"],
    live: "https://react-redux-todo-app-alpha.vercel.app/",
    github: "https://github.com/yashrajsingh097/React-Redux-Todo-App",
  },
  {
    number: "02",
    title: "WanderLust",
    category: "Full Stack Development",
    description:
      "A travel listing web application inspired by Airbnb, featuring property listings, user authentication and review functionality.",
    tech: ["Node.js", "Express.js", "MongoDB", "EJS"],
    live: "https://wanderlust-webapp-8tl3.onrender.com/",
    github: "https://github.com/yashrajsingh097/Wanderlust---WebApp",
  },
  {
    number: "03",
    title: "Live Weather Dashboard",
    category: "Frontend Development",
    description:
      "A weather dashboard that fetches real-time weather information using an API, with city validation and error handling.",
    tech: ["HTML", "CSS", "JavaScript", "Weather API"],
    live: "",
    github: "",
  },
  {
    number: "04",
    title: "Spotify Clone",
    category: "Frontend Development",
    description:
      "A music streaming platform interface inspired by Spotify, built to practice layouts and responsive web design.",
    tech: ["HTML5", "CSS3"],
    live: "",
    github: "",
  },
];

const projectContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const projectItem = {
  hidden: {
    opacity: 0,
    y: 35,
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

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="section-label">MY RECENT WORK</span>
          <h2>Featured <span>Projects.</span></h2>
          <p>
            Some projects I've built while learning and exploring web development.
          </p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={projectContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {projects.map((project) => (
            <motion.div
              className="project-card"
              key={project.number}
              variants={projectItem}
            >
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="project-links">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live Demo <ExternalLink size={16} />
                  </a>
                )}

                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub <Code2 size={16} />
                  </a>
                )}

                {!project.live && !project.github && (
                  <span className="coming-soon">Links coming soon</span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
