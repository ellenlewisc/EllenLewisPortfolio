import localFont from "next/font/local";
import "./globals.css";
import Providers from "./components/providers";
import Navigation from "./components/navigation";

// Self-hosted from Fontshare (ITF Free Font License, free for commercial use)
const sans = localFont({
  variable: "--font-sans",
  display: "swap",
  src: [
    { path: "./fonts/Switzer-Variable.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/Switzer-VariableItalic.woff2", weight: "100 900", style: "italic" },
  ],
});

const display = localFont({
  variable: "--font-display",
  display: "swap",
  src: [{ path: "./fonts/CabinetGrotesk-Variable.woff2", weight: "100 900", style: "normal" }],
});

// JetBrains Mono, SIL Open Font License 1.1
const mono = localFont({
  variable: "--font-mono",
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
  themeColor: "#f8f2f0",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${display.variable} ${mono.variable}`}>
        <Providers>
          <Navigation>{children}</Navigation>
        </Providers>
      </body>
    </html>
  );
}
