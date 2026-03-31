import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navigation/Navbar";
import ScrollProgress from "@/components/shared/ScrollProgress";
import { ThemeProvider } from "@/components/shared/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Aditya Varshney | Developer Portfolio",
  description: "Full-stack developer specializing in building exceptional digital experiences. Explore my projects, skills, and get in touch.",
  keywords: ["developer", "portfolio", "full-stack", "react", "next.js", "web development", "Aditya Varshney"],
  authors: [{ name: "Aditya Varshney" }],
  openGraph: {
    title: "Aditya Varshney | Developer Portfolio",
    description: "Full-stack developer specializing in building exceptional digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-secondary dark:bg-primary text-primary dark:text-secondary transition-colors duration-300`}>
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
