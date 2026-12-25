import { Link } from "react-router-dom";

const experience = [
  { company: "MPC", role: "Ambassador (Full-Time)", date: "Present", image: "/assets/mpc.png", type: "AMBASSADOR", description: "Representing MPC and supporting awareness, community connections, and ecosystem growth." },
  { company: "Machine Lattice", role: "Community Growth & Moderator", date: "2026", image: "/assets/machine-lattice.png", type: "COMMUNITY GROWTH", description: "Supported community growth through Discord moderation, ecosystem research, outreach, member engagement, and content around Web3 governance and coordination." },
  { company: "HUIDU.IO", role: "Community Manager", date: "2026", image: "/assets/huidu.png", type: "COMMUNITY MANAGEMENT",description: "Managed daily community activities, supported members, encouraged engagement, planned and designed community campaigns, organized events and announcements, and helped maintain an active, welcoming, and well-organized community." },
  { company: "AthenaX", role: "Moderator (Discord & Telegram)", date: "2025", image: "/assets/athenax.png", type: "MODERATION", description: "Handled day-to-day Discord and Telegram moderation for a community of 10K+ members, managed support tickets, responded to member queries, resolved conflicts, controlled spam across channels, shared announcements, supported community campaigns, and helped maintain a safe, active, and welcoming environment." },
  { company: "Code Alpha", role: "Frontend Developer Intern", date: "2024", image: "/assets/code-alpha.png", type: "DEVELOPMENT", description: "Practiced frontend development by building responsive interfaces using HTML, CSS, and JavaScript. Completed assigned tasks within deadlines, worked on hands-on projects, solved practical development problems, and gained experience turning requirements into working web pages." }
];

export default function Experience() {
  return <main className="experience-page">
    <section className="work-hero">
      <div className="container work-hero-inner">
        <span className="work-eyebrow">CAREER / EXPERIENCE</span>
        <h1>Built through teams,<br/><span>people & practice.</span></h1>
        <p>My journey across Web3 communities and frontend development the teams I've supported, the responsibilities I've taken on, and the skills I've developed along the way.</p>
        <div className="work-hero-meta"><span>05 — EXPERIENCES</span><span>WEB3 & FRONTEND</span><span>PAKISTAN · REMOTE</span></div>
      </div>
    </section>
    <section className="experience-v2 section-space">
      <div className="container">
        <div className="work-section-head"><div><span className="work-eyebrow">01 / MY JOURNEY</span><h2>Where I've contributed<span className="projects-heading-period">.</span></h2></div><p>Different teams and roles, with a consistent focus on building useful experiences and helping communities grow.</p></div>
        <div className="experience-v2-list">
          {experience.map((item,index) => <article className="experience-v2-card" key={item.company}>
            <div className="experience-v2-number">0{index+1}</div>
            <div className={`experience-v2-logo logo-${item.company.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`}><img src={item.image} alt={`${item.company} logo`} /></div>
            <div className="experience-v2-info"><div className="experience-v2-top"><span>{item.type}</span><time>{item.date}</time></div><h3>{item.company}</h3><h4>{item.role}</h4><p>{item.description}</p></div>
            <div className="experience-v2-mark" aria-hidden="true">↗</div>
          </article>)}
        </div>
        <div className="experience-projects-link"><div><span className="work-eyebrow">NEXT / SELECTED BUILDS</span><h3>Want to see what I've built?</h3></div><Link to="/projects" className="projects-hero-cta">Explore projects <i className="bi bi-arrow-up-right"/></Link></div>
      </div>
    </section>
  </main>;
}
