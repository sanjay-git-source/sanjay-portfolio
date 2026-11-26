import { profile } from "../../data/profile";
import "./CustomFooter.css";

const CustomFooter = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-name">{profile.name}</p>
        <p className="footer-role">
          {profile.role} · {profile.location}
        </p>
        <div className="footer-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.phoneHref}>{profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
};

export default CustomFooter;
