import { motion } from "framer-motion";
import { experience } from "../../data/profile";
import usePrefersReducedMotion, { fadeIn } from "../../hooks/usePrefersReducedMotion";
import "./Experience.css";

const Experience = () => {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="section section-alt">
      <div className="container">
        <header className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Where I have worked</h2>
          <p className="section-lead">
            Full-time web application roles, from the current Laravel and Vue.js work back through ERP and commerce products.
          </p>
        </header>

        <ol className="timeline">
          {experience.map((role) => (
            <motion.li key={role.company} {...fadeIn(reduced)}>
              <article className="role-card">
                <div className="role-top">
                  <div>
                    <h3>{role.title}</h3>
                    <p className="role-company">{role.company}</p>
                  </div>
                  <p className="role-dates">{role.dates}</p>
                </div>
                <ul>
                  {role.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
