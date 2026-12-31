import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title: "Thank You – VGU Online",
  description: "Your enquiry has been submitted. Our counsellor will contact you shortly.",
};

export default function ThankYouPage() {
  return (
    <div className="ty-page">

      {/* ── Copy and paste this code between the head section of the Thank You Page ── */}
      <Script
        async
        src="https://www.googletagmanager.com/gtm.js?id=GTM-K58SGZFV"
        strategy="afterInteractive"
      />
      <Script id="gtm-ty-datalayer" strategy="afterInteractive">{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
      `}</Script>

      {/* ── Event snippet for Lead_Submit conversion page ── */}
      <Script id="gads-conversion" strategy="afterInteractive">{`
gtag('event', 'conversion', {
  'send_to': 'AW-18661444959/wKiRCPX_0NYdEN-avMJF',
  'value': 1.0,
  'currency': 'INR'
});
      `}</Script>

      {/* Header */}
      <header className="ty-header">
        <img src="/images/logo (1).png" alt="VGU Online" className="ty-logo" />
      </header>

      {/* Card */}
      <main className="ty-main">
        <div className="ty-card">

          {/* Green tick circle */}
          <div className="ty-icon">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none"
              stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="ty-heading">Thank You!</h1>

          <p className="ty-msg">
            Your enquiry has been submitted successfully.<br />
            Our expert counsellor will contact you shortly to guide you further.
          </p>

          {/* Info pills */}
          <div className="ty-pills">
            <span className="ty-pill">✔ UGC Entitled</span>
            <span className="ty-pill">✔ NAAC Accredited</span>
            <span className="ty-pill">✔ 100% Placement</span>
          </div>

          {/* Back to home */}
          <Link href="/" className="ty-btn">Back to Home</Link>

          <p className="ty-tag">#ThinkSuccessWithVGU</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="ty-footer">
        <p>© 2026 VGU Online University. All rights reserved.</p>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap');
        .ty-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: linear-gradient(135deg, #f0f7ff 0%, #fce8ee 100%);
          font-family: Poppins, system-ui, sans-serif;
        }
        .ty-header {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          background: #fff;
          border-bottom: 1px solid #e5eaf0;
        }
        .ty-logo { height: 48px; width: auto; object-fit: contain; }
        .ty-main {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 16px;
        }
        .ty-card {
          background: #fff;
          border-radius: 24px;
          box-shadow: 0 8px 40px rgba(0,0,0,.10);
          padding: 48px 36px;
          max-width: 460px;
          width: 100%;
          text-align: center;
          animation: tySlideUp .4s ease;
        }
        @keyframes tySlideUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .ty-icon {
          width: 80px; height: 80px;
          background: #dcfce7;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 24px;
        }
        .ty-heading {
          font-size: 2rem;
          font-weight: 800;
          color: #1d2430;
          margin-bottom: 12px;
        }
        .ty-msg {
          color: #555;
          font-size: .97rem;
          line-height: 1.7;
          margin-bottom: 24px;
        }
        .ty-pills {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 28px;
        }
        .ty-pill {
          background: #f0f7ff;
          color: #005885;
          font-size: .78rem;
          font-weight: 600;
          padding: 5px 14px;
          border-radius: 20px;
          border: 1px solid #c3ddf5;
        }
        .ty-btn {
          display: block;
          background: #ab1233;
          color: #fff;
          font-size: 1rem;
          font-weight: 700;
          padding: 14px;
          border-radius: 10px;
          text-decoration: none;
          transition: background .2s;
          margin-bottom: 16px;
        }
        .ty-btn:hover { background: #8c0e29; }
        .ty-tag { font-size: .82rem; color: #9ca3af; }
        .ty-footer {
          text-align: center;
          padding: 16px;
          font-size: .8rem;
          color: #6b7280;
          background: #fff;
          border-top: 1px solid #e5eaf0;
        }
        @media (max-width: 480px) {
          .ty-card { padding: 36px 20px; }
          .ty-heading { font-size: 1.6rem; }
        }
      `}</style>
    </div>
  );
}
