import type { Metadata } from "next";
import "./ai-software.css";

export const metadata: Metadata = {
  title: "ENSEGYPT",
  description:
    "ENSE Egypt – حلول رقمية متكاملة لتطوير البرمجيات، مواقع الويب، تطبيقات الهواتف، والذكاء الاصطناعي.",
  icons: {
    icon: [
      { url: "/ai-software/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/ai-software/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    shortcut: "/ai-software/favicon-32x32.png",
    apple: [{ url: "/ai-software/apple-touch-icon.png", sizes: "180x180" }],
  },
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
      </head>
      <body className="bg-white">{children}</body>
    </html>
  );
}
