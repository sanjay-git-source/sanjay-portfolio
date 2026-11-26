import { motion } from "framer-motion";
import { skillGroups } from "../../data/profile";
import usePrefersReducedMotion, { fadeIn } from "../../hooks/usePrefersReducedMotion";
import "./Skills.css";

const Skills = () => {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="section">
      <div className="container">
        <header className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Tools I use</h2>
          <p className="section-lead">
            Grouped by the work I do. Vue.js and PostgreSQL are part of the current product stack.
          </p>
        </header>
        <div className="row g-4">
          {skillGroups.map((group) => (
            <motion.div className="col-md-6" key={group.title} {...fadeIn(reduced)}>
              <article className="skill-group">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
