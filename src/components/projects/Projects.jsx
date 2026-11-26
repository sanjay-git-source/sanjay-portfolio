import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../../data/profile";
import usePrefersReducedMotion, { fadeIn } from "../../hooks/usePrefersReducedMotion";
import "./Projects.css";

const filters = [
  { id: "all", label: "All" },
  { id: "professional", label: "Professional" },
  { id: "practice", label: "Practice" },
];

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const reduced = usePrefersReducedMotion();
  const visible = projects.filter(
    (project) => filter === "all" || project.category === filter
  );
  const professional = visible.filter((project) => project.category === "professional");
  const practice = visible.filter((project) => project.category === "practice");

  const renderGrid = (items) => (
    <div className="row g-4">
      {items.map((project) => (
        <motion.div className="col-md-6 col-xl-4 d-flex" key={project.title} {...fadeIn(reduced)}>
          <article className="project-card">
            {/* {project.image ? (
              <img className="project-media" src={project.image} alt="" />
            ) : (
              <div className="project-fallback" aria-hidden="true">
                {project.title}
              </div>
            )} */}
            <div className="project-body">
              <h3>{project.title}</h3>
              {project.tags?.length > 0 && (
                <ul className="tag-list">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
              <p>{project.description}</p>
              {project.link && (
                <a
                  className="btn-fill project-link"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.linkLabel || "View"}
                </a>
              )}
            </div>
          </article>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section className="section section-alt">
      <div className="container">
        <header className="section-heading">
          <p className="eyebrow">Projects</p>
          <h2>Selected work</h2>
          <p className="section-lead">
            Professional delivery comes first. Practice builds stay available when you want the code.
          </p>
        </header>

        <div className="filter-row" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? "btn-fill" : "btn-ghost"}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {professional.length > 0 && (
          <div className="project-block">
            {filter === "all" && <h3 className="project-group-title">Selected work</h3>}
            {renderGrid(professional)}
          </div>
        )}

        {practice.length > 0 && (
          <div className="project-block">
            {filter === "all" && <h3 className="project-group-title">Other builds</h3>}
            {renderGrid(practice)}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
