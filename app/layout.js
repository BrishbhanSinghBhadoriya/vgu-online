import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "VGU Online Programs and Fees",
  description: "Online MBA, MCA, MA, BBA, BCA and BA from Vivekananda Global University, Jaipur.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* ── Favicon ── */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="shortcut icon" href="/favicon.ico" />

        {/* ── GTM — Home / Landing Page ── */}
        {/* Copy and paste this code between the head section of the home page */}
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-K58SGZFV"
          strategy="afterInteractive"
        />
        <Script id="gtm-datalayer" strategy="afterInteractive">{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
        `}</Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
