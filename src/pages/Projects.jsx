import ProjectCard from "../components/ProjectCard";
import projects from "../data/projectsData";
import { Link } from "react-router-dom";

export default function Projects() {
  return (
    <main className="projects-page">
      <section className="projects-landing-hero">
        <div className="container projects-landing-inner">
          <div className="projects-hero-copy">
            <span className="work-eyebrow">PORTFOLIO / SELECTED WORK</span>
            <p className="projects-hero-index">INDEPENDENT BUILDS <span>·</span> WEB EXPERIENCES <span>·</span> 2024—2026</p>
            <h1>Work that moves<br/><em>ideas forward.</em></h1>
            <p className="projects-hero-description">A selection of frontend and Web3 projects I've worked on — from responsive websites to decentralized product experiences. Open any project for a closer look at the build, tools, and source code.</p>
            <div className="projects-hero-actions">
              <a href="#selected-projects" className="projects-hero-cta">Explore selected work <i className="bi bi-arrow-down-right"/></a>
              <Link to="/experience" className="projects-hero-textlink">View my experience <i className="bi bi-arrow-up-right"/></Link>
            </div>
          </div>
          <div className="projects-hero-art" aria-hidden="true">
            <div className="projects-art-orbit orbit-a"/><div className="projects-art-orbit orbit-b"/>
            <div className="projects-art-core"><span>U/R</span><small>DESIGN · BUILD · ITERATE</small></div>
            <div className="projects-art-chip chip-one"><i className="bi bi-braces"/> FRONTEND</div>
            <div className="projects-art-chip chip-two"><i className="bi bi-boxes"/> WEB3</div>
            <span className="projects-art-cross">✳</span>
          </div>
          <div className="projects-hero-bottom"><span>01 / SELECTED PROJECTS</span><span>SCROLL TO EXPLORE ↓</span><span>BASED IN PAKISTAN · REMOTE</span></div>
        </div>
      </section>

      <section className="projects-intro-strip">
        <div className="container projects-intro-grid">
          <span className="work-eyebrow">THE APPROACH</span>
          <p>Good work is more than a screenshot. Each project page brings together the product context, key features, technology choices, and a visual preview.</p>
          <span className="projects-count"><strong>0{projects.length}</strong><small>FEATURED BUILDS</small></span>
        </div>
      </section>

      <section id="selected-projects" className="selected-work-v2 projects-showcase-section">
        <div className="container">
          <div className="work-section-head projects-section-head">
            <div><span className="work-eyebrow">01 / THE WORK</span><h2>Selected projects<span className="projects-heading-period">.</span></h2></div>
            <p>Choose a project to open its dedicated case page with a large preview, overview, stack, and repository link.</p>
          </div>
          <div className="project-v2-grid projects-grid-enhanced">
            {projects.map((project,index) => <ProjectCard key={project.id} project={project} index={index}/>)}
          </div>
        </div>
      </section>

      <section className="projects-bottom-cta">
        <div className="container projects-bottom-panel">
          <div><span className="work-eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let's build the next<br/><em>good thing.</em></h2></div>
          <Link to="/contact" className="projects-hero-cta">Get in touch <i className="bi bi-arrow-up-right"/></Link>
        </div>
      </section>
    </main>
  );
}
