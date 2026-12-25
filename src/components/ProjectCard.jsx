import { Link } from "react-router-dom";

export default function ProjectCard({ project, index }) {
  return (
    <article className="project-v2-card">
      <Link to={`/projects/${project.id}`} className="project-v2-image" aria-label={`Open ${project.title} project page`}>
        <img src={project.image} alt={`${project.title} project screenshot`} loading="lazy"/>
        <span className="project-v2-image-overlay"/>
        <span className="project-v2-preview-label"><i className="bi bi-window-stack"/> OPEN PROJECT PAGE</span>
        <span className="project-v2-index">0{index+1} / 03</span>
        <span className="project-v2-expand">↗</span>
      </Link>
      <div className="project-v2-body">
        <div className="project-v2-meta"><span>{project.category}</span><span>PROJECT 0{index+1}</span></div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-v2-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
        <div className="project-v2-actions">
          <Link to={`/projects/${project.id}`} className="project-v2-primary">View project page <i className="bi bi-arrow-up-right"/></Link>
          <a href={project.github} target="_blank" rel="noreferrer" className="project-v2-secondary">Source code <i className="bi bi-github"/></a>
        </div>
      </div>
    </article>
  );
}
