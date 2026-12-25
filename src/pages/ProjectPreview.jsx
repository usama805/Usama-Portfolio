import { Link, useParams } from "react-router-dom";
import projects from "../data/projectsData";

export default function ProjectPreview() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);
  if (!project) return <section className="project-detail-page"><div className="container"><h1>Project not found</h1><Link to="/projects">Back to projects</Link></div></section>;

  return <main className="project-detail-page">
    <section className="project-detail-hero">
      <div className="container">
        <Link to="/projects" className="detail-back-link"><i className="bi bi-arrow-left"/> All experience & projects</Link>
        <div className="detail-hero-grid">
          <div><span className="work-eyebrow">{project.category}</span><h1>{project.title}<span>.</span></h1><p>{project.summary}</p>
            <div className="detail-hero-actions">
              <a href={project.github} target="_blank" rel="noreferrer" className="detail-primary-link">View source code <i className="bi bi-arrow-up-right"/></a>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="detail-secondary-link">Open live website <i className="bi bi-box-arrow-up-right"/></a>}
            </div>
          </div>
          <aside className="detail-side-note"><span>PROJECT / 2026</span><strong>{project.id.toUpperCase()}</strong><small>SELECTED WORK</small></aside>
        </div>
      </div>
    </section>
    <section className="container detail-preview-section">
      <div className="detail-section-heading"><div><span className="work-eyebrow">01 / PROJECT PREVIEW</span><h2>Inside the project.</h2></div><span className="detail-preview-status"><i/> {project.liveUrl ? "LIVE WEBSITE" : "PROJECT SCREENSHOT"}</span></div>
      <div className="detail-browser">
        <div className="detail-browser-top"><div className="detail-browser-dots"><i/><i/><i/></div><span>{project.previewLabel}</span><span className="detail-browser-lock"><i className="bi bi-shield-check"/> PREVIEW</span></div>
        {project.liveUrl ? <iframe className="detail-live-iframe" src={project.liveUrl} title={`${project.title} live preview`} loading="lazy"/> : <div className="detail-image-stage"><img src={project.image} alt={`${project.title} project screenshot`}/></div>}
      </div>
      {!project.liveUrl && <p className="detail-live-hint">This page is ready for an interactive live preview. Add the deployed website address to this project's <code>liveUrl</code> in <code>src/data/projectsData.js</code>. Until then, the project screenshot is displayed here.</p>}
    </section>
    <section className="container detail-info-grid">
      <div className="detail-info-block"><span className="work-eyebrow">02 / OVERVIEW</span><h2>What’s included.</h2><ul>{project.features.map((feature)=><li key={feature}><i className="bi bi-arrow-up-right"/> {feature}</li>)}</ul></div>
      <div className="detail-info-block detail-tech-block"><span className="work-eyebrow">03 / TOOLKIT</span><h2>Built with.</h2><div className="project-v2-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><a href={project.github} target="_blank" rel="noreferrer" className="detail-github-link"><i className="bi bi-github"/> Explore repository <i className="bi bi-arrow-up-right"/></a></div>
    </section>
    <section className="container detail-next-project"><span className="work-eyebrow">KEEP EXPLORING</span><h2>More work, more stories.</h2><Link to="/projects" className="detail-back-link">Back to all projects <i className="bi bi-arrow-right"/></Link></section>
  </main>;
}
