import { Link } from "react-router-dom";

const skillGroups = [
  { label: "FRONTEND & DEVELOPMENT", items: ["HTML5", "CSS3", "JavaScript", "React.js","Tailwind CSS", "Bootstrap", "Vite", "Node.js", "Git & GitHub"] },
  { label: "COMMUNITY OPERATIONS", items: ["Discord Moderation", "Telegram Moderation", "Community Building", "Member Support", "Community Growth", "Outreach & Research"] },
  { label: "WEB3 & ECOSYSTEMS", items: ["Web3 Fundamentals", "IPFS", "DAO Communities", "PinMe", "Viem", "Content & Engagement"] }
];

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-7">
              <div className="availability"><span className="availability-dot" /> OPEN TO OPPORTUNITIES</div>
              <p className="hero-kicker">FRONTEND DEVELOPER <span>+</span> WEB3 COMMUNITY BUILDER</p>
              <h1>Turning ideas into <span className="gradient-text">useful digital</span> experiences.</h1>
              <p className="hero-description">I’m Usama Rabi — a frontend developer and Web3 community builder. I create responsive web experiences and help Web3 teams grow active, welcoming communities through moderation, engagement, and user support.</p>
              <div className="hero-actions">
                <Link to="/projects" className="btn btn-accent btn-lg">Explore projects <i className="bi bi-arrow-up-right ms-2" /></Link>
                <Link to="/contact" className="btn btn-outline-light-custom btn-lg">Contact me <i className="bi bi-chat-dots ms-2" /></Link>
              </div>
              <div className="hero-social">
                <span>FIND ME ON</span>
                <a href="https://github.com/usama805" target="_blank" rel="noreferrer">GitHub <i className="bi bi-arrow-up-right" /></a>
                <a href="mailto:usamarabi22@gmail.com">Email <i className="bi bi-arrow-up-right" /></a>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="hero-visual">
                <div className="orbit orbit-one" /><div className="orbit orbit-two" />
                <div className="visual-card">
                  <div className="visual-card-top"><span className="mono-label">PROFILE / 001</span><i className="bi bi-three-dots" /></div>
                  <img className="hero-profile-photo" src="/assets/usama-profile.jpg" alt="Usama Rabi at Google Cloud DevFest Islamabad 2025"  style={{ width: "270px", height: "270px", objectFit: "cover" }}  />
                  <div className="visual-name">Usama Rabi</div>
                  <div className="visual-role">Frontend Developer · Web3</div>
                  <div className="visual-divider" />
                  <div className="visual-stat-row"><span>FOCUS</span><strong>Frontend & community</strong></div>
                  <div className="visual-stat-row"><span>BASED IN</span><strong>Pakistan · Remote-ready</strong></div>
                  <div className="visual-code"><span>const</span> ideas = <b>build( )</b>;</div>
                </div>
                <div className="floating-tag tag-top"><i className="bi bi-code-slash" /> Frontend</div>
                <div className="floating-tag tag-bottom"><i className="bi bi-globe2" /> Web3</div>
                {/* <div className="floating-tag tag-bottom"><i className="bi bi-globe2" /> Community Manager</div> */}
                {/* <div className="floating-tag tag-bottom"><i className="bi bi-globe2" /> Community Moderator</div> */}
                <span className="visual-cross cross-one">+</span><span className="visual-cross cross-two">+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-showcase">
        <div className="container">
          <div className="skills-heading">
            <div>
              <span className="eyebrow">MY TOOLKIT</span>
              <h2>Technologies I use to <span className="gradient-text">make things work.</span></h2>
            </div>
            <p>A hands-on mix of frontend development, Web3 knowledge, and the day-to-day work of building healthy online communities.</p>
          </div>
          <div className="skills-category-grid">
            {skillGroups.map((group, index) => (
              <div className="skills-category" key={group.label}>
                <div className="skills-category-top"><span>0{index + 1}</span><small>{group.label}</small></div>
                <div className="skills-chip-list">
                  {group.items.map((skill) => (
                    <span className={skill === "PinMe" ? "skill-chip skill-chip-featured" : "skill-chip"} key={skill}>
                      {skill === "PinMe" && <i className="bi bi-cloud-arrow-up" />}
                      {skill}
                      {skill === "PinMe" && <small>IPFS HOSTING</small>}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-intro section-space">
        <div className="container">
          <div className="row gy-4 align-items-end">
            <div className="col-lg-7">
              <span className="eyebrow">A LITTLE ABOUT MY WORK</span>
              <h2 className="section-title">A mix of <span className="gradient-text">technical thinking</span> and community perspective.</h2>
            </div>
            <div className="col-lg-5">
              <p className="muted-copy">I enjoy creating interfaces that feel clear and intuitive, while also understanding the people and communities behind the products. My work sits between frontend development, Web3, and digital operations.</p>
              <Link to="/about" className="text-button">More about me <i className="bi bi-arrow-right ms-2" /></Link>
            </div>
          </div>
          <div className="home-feature-grid">
            <div className="feature-tile"><span className="feature-index">01 / BUILD</span><i className="bi bi-braces" /><h3>Frontend development</h3><p>Responsive websites and practical interfaces built with modern frontend tools.</p></div>
            <div className="feature-tile"><span className="feature-index">02 / EXPLORE</span><i className="bi bi-boxes" /><h3>Web3 foundations</h3><p>Exploring decentralized applications, blockchain ecosystems, and IPFS-based experiences.</p></div>
            <div className="feature-tile"><span className="feature-index">03 / CONNECT</span><i className="bi bi-people" /><h3>Community operations</h3><p>Supporting users, growing communities, and creating meaningful engagement.</p></div>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container">
          <div className="cta-panel">
            <div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s make something <span className="gradient-text">meaningful.</span></h2></div>
            <Link to="/contact" className="btn btn-accent btn-lg">Start a conversation <i className="bi bi-arrow-up-right ms-2" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
