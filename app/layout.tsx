import type { Metadata } from "next";
import "./ai-software.css";

export const metadata: Metadata = {
  title: "AI Software || Nexsas",
  description:
    "Nexsas - Software, SaaS & Startup Tailwind Template with modern AI software landing page.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="light" data-force-theme="light">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var h=document.documentElement;h.setAttribute("dir","rtl");h.setAttribute("lang","ar");h.classList.remove("dark");h.classList.add("light");h.dataset.forceTheme="light";try{localStorage.setItem("color-theme","light")}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/ai-software/assets/main.css" />
        <link
          rel="icon"
          type="image/png"
          href="/ai-software/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/ai-software/favicon.svg" />
        <link rel="shortcut icon" href="/ai-software/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/ai-software/apple-touch-icon.png"
        />
      </head>
      <body className="bg-white">{children}</body>
    </html>
  );
}
