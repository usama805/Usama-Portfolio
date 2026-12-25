import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top row align-items-center gy-4">
          <div className="col-lg-6">
            <Link className="brand-mark footer-brand" to="/">
              <span className="brand-symbol">u<span></span></span>
              <span>usama rabi</span>
            </Link>
            <p className="footer-note mb-0 mt-3">Building thoughtful interfaces and contributing to better Web3 experiences.</p>
          </div>
          <div className="col-lg-6">
            <div className="social-links justify-content-lg-end">
              <a href="https://github.com/usama805" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="bi bi-github" /></a>
              <a href="mailto:usamarabi22@gmail.com" aria-label="Email"><i className="bi bi-envelope" /></a>
              {/* Replace these platform home links with your personal profile URLs when ready. */}
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="bi bi-linkedin" /></a>
              <a href="https://t.me/" target="_blank" rel="noreferrer" aria-label="Telegram"><i className="bi bi-telegram" /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2">
          <span>© {new Date().getFullYear()} Usama Rabi. All rights reserved.</span>
          <span>Designed with care · Built with React</span>
        </div>
      </div>
    </footer>
  );
}
