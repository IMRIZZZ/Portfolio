import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Nav } from "@/components/nav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Rizwan Qureshi",
    default: "Rizwan Qureshi — Full-Stack Web & Mobile Developer",
  },
  description:
    "Rizwan Qureshi is a Full-Stack Web & Mobile Developer and Software Engineer specializing in React, Next.js, Node.js, and Flutter. Building scalable, AI-assisted digital products.",
  authors: [{ name: "Rizwan Qureshi", url: "https://github.com/IMRIZZZ" }],
  creator: "Rizwan Qureshi",
  publisher: "Rizwan Qureshi",
  robots: "index, follow",
  openGraph: {
    title: "Rizwan Qureshi | Full-Stack Web & Mobile Developer",
    description:
      "Full-Stack Web & Mobile Developer | Software Engineer | Product Builder. React, Next.js, Node.js, Flutter.",
    type: "website",
    locale: "en_IN",
    siteName: "Rizwan Qureshi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rizwan Qureshi | Full-Stack Web & Mobile Developer",
    description: "Building scalable, AI-assisted full-stack web & mobile products.",
    creator: "@IMRIZZZ",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          {/* Inline theme script to prevent flash of wrong theme on first paint */}
          <script
            id="theme-init"
            dangerouslySetInnerHTML={{
              __html: `(function(){var t=localStorage.getItem('theme');if(!t){t='dark';localStorage.setItem('theme',t);}document.documentElement.classList.add(t);})()`,
            }}
          />
        </head>
        <body className={`${inter.variable} font-sans antialiased min-h-screen`}>
          <Nav />
          {children}
        </body>
      </html>
    </ThemeProvider>
  );
}
