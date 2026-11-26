import { motion } from "framer-motion";
import { about, education, profile } from "../../data/profile";
import usePrefersReducedMotion, { fadeIn } from "../../hooks/usePrefersReducedMotion";
import "./About.css";

const About = () => {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="section">
      <div className="container">
        <motion.div {...fadeIn(reduced)}>
          <header className="section-heading">
            <p className="eyebrow">About</p>
            <h2>Who I am</h2>
          </header>
          {about.paragraphs.map((paragraph) => (
            <p className="about-text" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </motion.div>

        <motion.article className="education-card" {...fadeIn(reduced)}>
          <p className="eyebrow">Education</p>
          <h3>{education.degree}</h3>
          <p className="education-school">{education.school}</p>
          <p className="muted education-meta">
            {education.dates} · {education.score}
          </p>
          <p className="education-note">{education.note}</p>
          <p className="muted education-meta">Languages: {profile.languages.join(", ")}</p>
        </motion.article>
      </div>
    </section>
  );
};

export default About;
