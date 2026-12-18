import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Devesh Bisht — Graphic Designer, UI/UX Designer & Web Designer",
    template: "%s — Devesh Bisht",
  },
  description:
    "Portfolio of Devesh Bisht, a graphic designer, UI/UX designer and web designer based in Dehradun, India. Visual Logic: designing with intention.",
  keywords: ["Devesh Bisht", "graphic designer", "UI/UX designer", "web designer", "Dehradun", "portfolio", "branding"],
  openGraph: {
    title: "Devesh Bisht — Visual Logic: Designing with Intention",
    description: "Graphic design, UI/UX and web design by Devesh Bisht, Dehradun, India.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f4f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
