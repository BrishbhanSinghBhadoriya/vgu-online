"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { images, courses, rankings, reasons, partners, steps, topQueries } from "./data";

const STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
  "Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh",
];

/* ── REASON ICONS ── */
const ReasonIcon = ({ name }) => {
  if (name === "curriculum") return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="8" fill="#f0f4f8"/>
      <path d="M10 11h16M10 15h16M10 19h10" stroke="#005885" strokeWidth="2" strokeLinecap="round"/>
      <path d="M22 20l2 2 4-4" stroke="#ab1233" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="9" y="8" width="18" height="20" rx="2" stroke="#005885" strokeWidth="1.5" fill="none"/>
    </svg>
  );
  if (name === "faculty") return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="8" fill="#f0f4f8"/>
      <circle cx="18" cy="13" r="4" stroke="#005885" strokeWidth="1.5" fill="none"/>
      <path d="M10 27c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="#005885" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M22 10l1.5 1.5L26 9" stroke="#ab1233" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="8" fill="#f0f4f8"/>
      <rect x="9" y="14" width="18" height="13" rx="2" stroke="#005885" strokeWidth="1.5" fill="none"/>
      <path d="M13 14v-2a5 5 0 0 1 10 0v2" stroke="#005885" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <circle cx="18" cy="20" r="2" fill="#ab1233"/>
      <path d="M18 22v3" stroke="#ab1233" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
};

/* ── POPUP FORM ── */
function EnquiryPopup({ defaultCourse = "", onClose }) {
  const router = useRouter();
  const [popStatus, setPopStatus] = useState("idle");
  const [popError, setPopError] = useState("");
  const [selCourse, setSelCourse] = useState(defaultCourse);

  // close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  async function handleSubmit(e) {
    e.preventDefault();
    setPopStatus("sending");
    const fd = new FormData(e.target);
    const payload = {
      name:    fd.get("name"),
      email:   fd.get("email"),
      phone:   fd.get("phone"),
      state:   fd.get("state"),
      course:  fd.get("course"),
      consent: true,
    };
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        router.push("/thankyou");
      } else {
        setPopStatus("error");
        setPopError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setPopStatus("error");
      setPopError("Network error. Please try again.");
    }
  }

  return (
    <div className="popup-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="popup-box" role="dialog" aria-modal="true" aria-label="Enquiry Form">

        <button className="popup-close" onClick={onClose} aria-label="Close">✕</button>

        <div className="popup-logo">
          <img src={images.logo} alt="VGU Online" className="popup-logo-img" />
        </div>

        <p className="popup-title">Speak to an admission counsellor</p>
        <div className="popup-badges">
          <span className="popup-badge"><span className="badge-tick">✔</span> Online Exam</span>
          <span className="popup-badge"><span className="badge-tick">✔</span> 100% Placement Assistance</span>
        </div>

        {popStatus === "done" ? (
          <div className="popup-success">
            <p>✅ Enquiry sent! A counsellor will contact you soon.</p>
            <button className="popup-submit-btn" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="popup-form">
            <input name="name" required placeholder="Enter Name" className="popup-input" autoComplete="name" />
            <input name="email" type="email" required placeholder="Enter email" className="popup-input" autoComplete="email" />
            <div className="popup-phone-wrap">
              <input name="phone" type="tel" required pattern="[6-9][0-9]{9}" placeholder="Enter Phone No." className="popup-input" autoComplete="tel-national" />
              <span className="popup-spam-badge">🛡 We don't spam</span>
            </div>
            <select name="state" required className="popup-select" defaultValue="">
              <option value="" disabled>Select State</option>
              {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select name="course" required className="popup-select" value={selCourse} onChange={(e) => setSelCourse(e.target.value)}>
              <option value="" disabled>Select Course</option>
              {courses.map((c) => (
                <option key={c.code} value={c.code}>{c.code} – {c.name}</option>
              ))}
            </select>

            <p className="popup-mentor-line">
              <span className="mentor-icon">🎯</span>
              <span>Only a certified mentor will assist you</span>
            </p>
            <p className="popup-consent">
              I authorize a representative to contact me via phone and/or email.
              This will override registry on DND/NDNC.
            </p>

            {popStatus === "error" && <p className="popup-error">{popError}</p>}

            <button type="submit" className="popup-submit-btn" disabled={popStatus === "sending"}>
              {popStatus === "sending" ? "Sending…" : "Apply Now"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* ── SLIDER ── */
function Slider({ children, perView = 3 }) {
  const [idx, setIdx] = useState(0);
  const items = Array.isArray(children) ? children : [children];
  const pages = Math.ceil(items.length / perView);
  return (
    <div className="slider-wrap">
      <div className="slider-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {Array.from({ length: pages }, (_, p) => (
          <div key={p} className="slider-page">
            {items.slice(p * perView, p * perView + perView)}
          </div>
        ))}
      </div>
      <div className="dots">
        {Array.from({ length: pages }, (_, p) => (
          <button key={p} className={`dot${idx === p ? " active" : ""}`} onClick={() => setIdx(p)} aria-label={`Page ${p + 1}`} />
        ))}
      </div>
    </div>
  );
}

/* ── MAIN PAGE ── */
export default function Home() {
  const [level, setLevel]     = useState("All");
  const [popup, setPopup]     = useState(false);
  const [popCourse, setPopCourse] = useState("");
  const [year, setYear]       = useState(2026);

  useEffect(() => { setYear(new Date().getFullYear()); }, []);

  function openPopup(code = "") {
    setPopCourse(code);
    setPopup(true);
    document.body.style.overflow = "hidden";
  }

  function closePopup() {
    setPopup(false);
    document.body.style.overflow = "";
  }

  const shown = courses.filter((c) => level === "All" || c.level === level);

  return (
    <>
      {/* ── HEADER ── */}
      <header className="header">
        <div className="wrap bar">
          <div className="logo-wrap" onClick={() => openPopup()} style={{ cursor: "pointer" }}>
            <img src={images.logo} alt="VGU Online" className="logo-img" />
          </div>
          <button className="btn-enroll" onClick={() => openPopup()}>Enroll Now</button>
        </div>
      </header>

      <main>
        {/* ── HERO ── */}
        <section className="hero-section">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <h1 onClick={() => openPopup()} style={{ cursor: "pointer" }}>
                Vivekananda Global University <span style={{ color: "#005885" }}>(VGU)</span> Online Programs
              </h1>
              <p className="hero-sub">Get a Degree from VGU Online University</p>
              <p className="hero-info">Online Degree | Online Exams | 100% Placement Assistance</p>
              <div className="hero-btns">
                <button className="btn-red" onClick={() => openPopup()}>Download Brochure</button>
                <button className="btn-red" onClick={() => openPopup()}>Apply Now</button>
              </div>
              <p className="admission-closing" onClick={() => openPopup()} style={{ cursor: "pointer" }}>
                Admission Closing Soon.
              </p>
            </div>
            <div className="hero-img-wrap" onClick={() => openPopup()} style={{ cursor: "pointer" }}>
              <img src={images.hero} alt="VGU Campus" className="hero-img" />
            </div>
          </div>
        </section>

        {/* ── RANKINGS ── */}
        <section className="rankings-section">
          <div className="wrap">
            <h2 className="section-title" onClick={() => openPopup()} style={{ cursor: "pointer" }}>
              VGU Online University
            </h2>
            <p className="section-sub">How about getting a degree from the top ranked university?</p>
            <Slider perView={3}>
              {rankings.map((r) => (
                <div key={r.key} className="rank-card clickable" onClick={() => openPopup()}>
                  <div className="rank-img-wrap">
                    <img src={images[r.key]} alt={r.label} className="rank-img" />
                  </div>
                  <p className="rank-label">{r.label}</p>
                </div>
              ))}
            </Slider>
          </div>
        </section>

        {/* ── REASONS ── */}
        <section className="reasons-section">
          <div className="wrap">
            <div className="reasons-logo" onClick={() => openPopup()} style={{ cursor: "pointer" }}>
              <img src={images.logo} alt="VGU Online" className="reasons-logo-img" />
            </div>
            <p className="reasons-title" onClick={() => openPopup()} style={{ cursor: "pointer" }}>
              Reasons to Pursue Online Degree from VGU Online
            </p>
            <div className="reasons-grid">
              {reasons.map((r) => (
                <div key={r.title} className="reason-card">
                  <div className="reason-header" onClick={() => openPopup()} style={{ cursor: "pointer" }}>
                    <ReasonIcon name={r.icon} />
                    <h3 className="reason-heading">{r.title}</h3>
                  </div>
                  <ul className="reason-list">
                    {r.points.map((p) => (
                      <li key={p} className="reason-item" onClick={() => openPopup()} style={{ cursor: "pointer" }}>
                        <span className="check-icon">✔</span> {p}
                      </li>
                    ))}
                  </ul>
                  <button className="btn-know" onClick={() => openPopup()}>Know More</button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CERTIFICATE ── */}
        <section className="cert-section" onClick={() => openPopup()} style={{ cursor: "pointer" }}>
          <div className="wrap cert-grid">
            <div className="cert-img-wrap">
              <img src={images.certificate} alt="VGU Sample Certificate" className="cert-img" />
            </div>
            <div className="cert-text">
              <h2 className="cert-heading">Earn a UGC-Entitled, Globally Recognized Degree with VGU Online!</h2>
              <ul className="cert-list">
                <li>UGC-Entitled &amp; NAAC Accredited</li>
                <li>Degree from a Globally Ranked University</li>
                <li>Recognized &amp; Accepted in India and Abroad</li>
                <li>Equivalent to VGU's On-Campus Program</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── COURSES ── */}
        <section className="courses-section" id="courses">
          <div className="wrap">
            <div className="course-tabs">
              {["All", "UG", "PG"].map((l) => (
                <button key={l} className={`tab-btn${level === l ? " active" : ""}`} onClick={() => setLevel(l)}>
                  {l === "All" ? "All Courses" : `${l} Courses`}
                </button>
              ))}
            </div>
            <h2 className="section-title" style={{ textAlign: "center", color: "#1d2430", marginTop: 24 }}>
              Online Master's &amp; Bachelor's Program
            </h2>
            <div className="courses-grid">
              {shown.map((c) => (
                <div key={c.code} className="course-card clickable" onClick={() => openPopup(c.code)}>
                  <div className="course-img-wrap">
                    <img src={images[c.code]} alt={`Online ${c.code}`} className="course-img" />
                  </div>
                  <div className="course-body">
                    <h3 className="course-title">Online {c.code}</h3>
                    <span className="course-badge">{c.name}</span>
                    <div className="course-meta">
                      <p><span className="meta-icon">🎓</span> <strong>Eligibility:</strong> {c.need}</p>
                      <p><span className="meta-icon">🕐</span> <strong>Duration:</strong> {c.time}</p>
                      <p><span className="meta-icon">₹</span> <strong>Fees:</strong> {c.fee.toLocaleString("en-IN")}/Semester</p>
                    </div>
                    <button className="btn-apply" onClick={(e) => { e.stopPropagation(); openPopup(c.code); }}>
                      APPLY NOW
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ADMISSION PROCESS ── */}
        <section className="admission-section">
          <div className="wrap">
            <h2 className="section-title" style={{ textAlign: "center", color: "#1d2430" }}>Admission Process</h2>
            <div className="steps-card">
              <div className="steps-line-wrap">
                {steps.map((s) => (
                  <div key={s.step} className="step-item clickable" onClick={() => openPopup()}>
                    <p className="step-label">{s.step}</p>
                    <div className="step-dot" />
                    <p className="step-desc">{s.desc}</p>
                  </div>
                ))}
                <div className="steps-line" />
              </div>
            </div>
          </div>
        </section>

        {/* ── HIRING PARTNERS ── */}
        <section className="partners-section">
          <div className="wrap">
            <h2 className="section-title" style={{ textAlign: "center", color: "#1d2430" }}>Our learners works at</h2>
            <p className="section-sub" style={{ textAlign: "center" }}>Top hiring partners at VGU Online</p>
            <Slider perView={6}>
              {partners.map((p) => (
                <div key={p.key} className="partner-card clickable" onClick={() => openPopup()}>
                  <img src={images[p.key]} alt={p.label} className="partner-img" />
                </div>
              ))}
            </Slider>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="cta-section">
          <div className="wrap cta-inner">
            <p className="cta-top">Connect for any queries</p>
            <h2 className="cta-heading">VGU Online University</h2>
            <button className="btn-contact" onClick={() => openPopup()}>Contact Us</button>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="wrap footer-grid">
          {topQueries.map((col, i) => (
            <div key={i} className="footer-col">
              <h4 className="footer-heading">Top Query</h4>
              <div className="footer-divider" />
              <ul className="footer-links">
                {col.map((q) => (
                  <li key={q}>
                    <a href="#" onClick={(e) => { e.preventDefault(); openPopup(); }}>{q}</a>
                  </li>
                ))}
              </ul>
              <button className="btn-read" onClick={() => openPopup()}>READ MORE</button>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} VGU Online. All rights reserved.</p>
        </div>
      </footer>

      {/* ── POPUP ── */}
      {popup && <EnquiryPopup defaultCourse={popCourse} onClose={closePopup} />}
    </>
  );
}
