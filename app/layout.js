import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "VGU Online Programs and Fees",
  description: "Online MBA, MCA, MA, BBA, BCA and BA from Vivekananda Global University, Jaipur.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* ── Google Tag Manager ── */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-K58SGZFV"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}</Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
