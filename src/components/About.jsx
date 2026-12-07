
import "./About.css";
import { Code2, Lightbulb, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const cardContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardItem = {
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

export default function About() {
  const highlights = [
    {
      icon: <Code2 size={23} />,
      title: "Clean Code",
      description: "Writing readable and maintainable code."
    },
    {
      icon: <Lightbulb size={23} />,
      title: "Problem Solving",
      description: "Enjoy solving challenges and learning new things."
    },
    {
      icon: <Rocket size={23} />,
      title: "Continuous Learning",
      description: "Always exploring new technologies and improving."
    }
  ];

  return (
    <section className="about-section" id="about">
      <motion.div
        className="about-container"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-heading">
          <span className="section-label">GET TO KNOW ME</span>
          <h2>About <span>Me.</span></h2>
          <p>A little introduction about my journey.</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>
              Turning ideas into
              <span> digital experiences.</span>
            </h3>

            <p>
              I'm Yashraj Singh Mourya, an aspiring MERN Stack Developer
              passionate about building modern and responsive web
              applications.
            </p>

            <p>
              I enjoy working with React.js, JavaScript and backend
              technologies. I love exploring new tools, solving problems
              and continuously improving my development skills.
            </p>

            <p>
              My goal is to grow as a software developer and contribute
              to building meaningful digital products.
            </p>

            <p>
              Currently learning → Building → Applying → Improving.
            </p>
          </div>

          <motion.div
            className="about-highlights"
            variants={cardContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {highlights.map((item, index) => (
              <motion.div
                className="highlight-card"
                key={index}
                variants={cardItem}
              >
                <div className="highlight-icon">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
