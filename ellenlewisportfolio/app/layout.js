import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./components/providers";
import Navigation from "./components/navigation";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://ellenlewis.dev"),
  title: "Ellen Lewis | Full-Stack Software Developer",
  description:
    "Ellen Lewis is a full-stack software developer in Halifax, Nova Scotia, delivering web applications with .NET, C#, React and Next.js from requirements to launch.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={sans.variable}>
        <Providers>
          <Navigation>{children}</Navigation>
        </Providers>
      </body>
    </html>
  );
}
