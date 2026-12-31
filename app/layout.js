import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "VGU Online Programs and Fees",
  description: "Online MBA, MCA, MA, BBA, BCA and BA from Vivekananda Global University, Jaipur.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

        {/* ════ HOME PAGE HEAD — Google instruction ════ */}
        {/* <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-K58SGZFV"></script> */}
        <Script
          id="gtm-load"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-K58SGZFV"
          strategy="beforeInteractive"
        />
        {/* <script>window.dataLayer=...;gtag('js',new Date())</script> */}
        <Script id="gtm-init" strategy="beforeInteractive">{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
        `}</Script>
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
