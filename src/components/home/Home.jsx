import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import { profile } from "../../data/profile";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";
import "./Home.css";

const Home = () => {
  const reduced = usePrefersReducedMotion();
  const motionProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
      };

  return (
    <motion.section className="hero" {...motionProps}>
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <p className="eyebrow">{profile.location}</p>
            <h1>{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-summary">{profile.summary}</p>
            <div className="hero-actions">
              <Link className="btn-fill" to="experience" smooth duration={500} offset={-72}>
                View experience
              </Link>
              <a className="btn-ghost" href={profile.resume} download>
                Download resume
              </a>
              <Link className="btn-ghost" to="contact" smooth duration={500} offset={-72}>
                Contact
              </Link>
            </div>
            <div className="hero-links">
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <FaEnvelope />
                <span>{profile.email}</span>
              </a>
              <a href={profile.phoneHref} aria-label="Phone">
                <FaPhoneAlt />
                <span>{profile.phone}</span>
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub />
                <span>GitHub</span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
          <div className="col-lg-5 text-center">
            <img
              className="hero-photo"
              src="/profile.png"
              alt={profile.name}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Home;
