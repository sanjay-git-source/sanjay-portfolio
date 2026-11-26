import { Link } from "react-scroll";
import { profile } from "../../data/profile";
import "./CustomNavbar.css";

const links = [
  { to: "home", label: "Home" },
  { to: "about", label: "About" },
  { to: "experience", label: "Experience" },
  { to: "skills", label: "Skills" },
  { to: "projects", label: "Projects" },
  { to: "contact", label: "Contact" },
];

function closeMenu() {
  const menu = document.getElementById("navbarNav");
  const toggler = document.querySelector(".navbar-toggler");
  if (menu?.classList.contains("show")) {
    menu.classList.remove("show");
    toggler?.setAttribute("aria-expanded", "false");
    toggler?.classList.add("collapsed");
  }
}

const CustomNavbar = () => {
  return (
    <nav className="navbar navbar-expand-lg site-nav sticky-top">
      <div className="container">
        <Link
          className="navbar-brand"
          to="home"
          smooth
          duration={500}
          offset={-72}
          onClick={closeMenu}
        >
          {profile.name}
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Open menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-lg-center">
            {links.map((item) => (
              <li className="nav-item" key={item.to}>
                <Link
                  className="nav-link"
                  to={item.to}
                  smooth
                  duration={500}
                  spy
                  offset={-72}
                  activeClass="is-active"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <a className="btn-fill nav-resume" href={profile.resume} download>
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default CustomNavbar;
