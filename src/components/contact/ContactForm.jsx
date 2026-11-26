import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import { profile } from "../../data/profile";
import usePrefersReducedMotion, { fadeIn } from "../../hooks/usePrefersReducedMotion";
import "./ContactForm.css";

const ContactForm = () => {
  const reduced = usePrefersReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\nFrom: ${formData.name} <${formData.email}>`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section">
      <div className="container">
        <header className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s talk</h2>
          <p className="section-lead">
            Email and phone are the fastest way to reach me. The form opens your mail app with the message filled in.
          </p>
        </header>

        <div className="row g-4 align-items-start">
          <motion.div className="col-lg-5" {...fadeIn(reduced)}>
            <ul className="contact-list">
              <li>
                <a href={`mailto:${profile.email}`}>
                  <FaEnvelope aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li>
                <a href={profile.phoneHref}>
                  <FaPhoneAlt aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <FaLinkedin aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div className="col-lg-7" {...fadeIn(reduced)}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label" htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="form-control"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn-fill">
                Open email
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
