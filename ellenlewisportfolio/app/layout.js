import localFont from "next/font/local";
import "./globals.css";
import Navigation from "./components/navigation";
import Footer from "./components/footer";

// Self-hosted from Fontshare (ITF Free Font License, free for commercial use)
const switzer = localFont({
  variable: "--font-switzer",
  display: "swap",
  src: [
    { path: "./fonts/Switzer-Variable.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/Switzer-VariableItalic.woff2", weight: "100 900", style: "italic" },
  ],
});

// Fraunces, SIL Open Font License 1.1
const fraunces = localFont({
  variable: "--font-fraunces",
  display: "swap",
  src: [{ path: "./fonts/Fraunces-Variable.ttf", weight: "100 900", style: "normal" }],
});

// JetBrains Mono, SIL Open Font License 1.1
const jetbrains = localFont({
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
  src: [{ path: "./fonts/JetBrainsMono-Variable.woff2", weight: "400 700", style: "normal" }],
});

export const metadata = {
  metadataBase: new URL("https://ellenlewis.dev"),
  title: "Ellen Lewis | Full-Stack Software Developer",
  description:
    "Ellen Lewis is a full-stack software developer in Halifax, Nova Scotia, delivering web applications with .NET, C#, React and Next.js from requirements to launch.",
};

export const viewport = {
  themeColor: "#f2d6cf",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${switzer.variable} ${fraunces.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-[200%] rounded-md bg-lead px-4 py-2 font-semibold text-white focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
