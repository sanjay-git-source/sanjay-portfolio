import CustomNavbar from "./components/navbar/CustomNavbar";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import Home from "./components/home/Home";
import About from "./components/about/About";
import Experience from "./components/experience/Experience";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import ContactForm from "./components/contact/ContactForm";
import CustomFooter from "./components/footer/CustomFooter";

function App() {
  return (
    <>
      <CustomNavbar />
      <ScrollToTop />
      <main>
        <div id="home">
          <Home />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="experience">
          <Experience />
        </div>
        <div id="skills">
          <Skills />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="contact">
          <ContactForm />
        </div>
      </main>
      <CustomFooter />
    </>
  );
}

export default App;
