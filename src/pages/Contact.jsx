import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [attempted, setAttempted] = useState(false);

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    setAttempted(true);
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    const subject = encodeURIComponent(form.subject || `Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Hi Usama,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:usamarabi22@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section className="page-hero contact-hero">
        <div className="container">
          <span className="eyebrow">CONTACT / 003</span>
          <h1>Have something in <span className="gradient-text">mind?</span></h1>
          <p className="page-hero-copy">Whether it’s a project, an opportunity, or just an interesting conversation, I’d be glad to hear from you.</p>
        </div>
      </section>
      <section className="section-space contact-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <span className="eyebrow">GET IN TOUCH</span>
              <h2 className="section-title">Let’s start with a simple hello.</h2>
              <p className="muted-copy contact-copy">The best way to reach me is by email. You can also explore my code and projects on GitHub.</p>
              <a className="contact-method" href="mailto:usamarabi22@gmail.com"><span className="contact-method-icon"><i className="bi bi-envelope" /></span><span><small>EMAIL ME</small><strong>usamarabi22@gmail.com</strong></span><i className="bi bi-arrow-up-right ms-auto" /></a>
              <a className="contact-method" href="https://github.com/usama805" target="_blank" rel="noreferrer"><span className="contact-method-icon"><i className="bi bi-github" /></span><span><small>GITHUB</small><strong>github.com/usama805</strong></span><i className="bi bi-arrow-up-right ms-auto" /></a>
              <div className="contact-availability"><span className="availability-dot" /> Available for remote opportunities and collaboration</div>
            </div>
            <div className="col-lg-7">
              <form className="contact-form" onSubmit={submit} noValidate>
                <div className="form-heading"><span className="mono-label">SEND A MESSAGE</span><span className="form-index">01 — 04</span></div>
                <div className="row g-3">
                  <div className="col-md-6"><label htmlFor="name">Your name *</label><input id="name" name="name" value={form.name} onChange={update} placeholder="e.g. Alex Morgan" className={attempted && !form.name.trim() ? "is-invalid" : ""} /><div className="invalid-feedback">Please enter your name.</div></div>
                  <div className="col-md-6"><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" value={form.email} onChange={update} placeholder="alex@example.com" className={attempted && !form.email.trim() ? "is-invalid" : ""} /><div className="invalid-feedback">Please enter your email.</div></div>
                  <div className="col-12"><label htmlFor="subject">Subject</label><input id="subject" name="subject" value={form.subject} onChange={update} placeholder="What would you like to discuss?" /></div>
                  <div className="col-12"><label htmlFor="message">Your message *</label><textarea id="message" name="message" rows="5" value={form.message} onChange={update} placeholder="Tell me a little about it..." className={attempted && !form.message.trim() ? "is-invalid" : ""} /><div className="invalid-feedback">Please add a short message.</div></div>
                  <div className="col-12 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mt-4"><button className="btn btn-accent btn-lg" type="submit">Send message <i className="bi bi-arrow-up-right ms-2" /></button><span className="form-hint">Opens your default email app.</span></div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
