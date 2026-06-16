import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticlesBackground from "@/components/ParticlesBackground";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Shovon Dey | Software Development Engineer Portfolio",
  description: "Personal portfolio of Shovon Dey, an aspiring Software Development Engineer (SDE) and Computer Science student. Showcasing software engineering projects, tech stack, and experience.",
  keywords: [
    "Shovon Dey",
    "Software Development Engineer",
    "SDE",
    "Full-Stack Developer",
    "Java Developer",
    "Python Developer",
    "Chandigarh University",
    "Software Engineer Portfolio"
  ],
  authors: [{ name: "Shovon Dey" }],
  openGraph: {
    title: "Shovon Dey | Software Development Engineer",
    description: "Building scalable web applications, REST APIs, and software solutions with Java, Python, and modern technologies.",
    url: "https://shovondey.dev",
    siteName: "Shovon Dey Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shovon Dey | Software Development Engineer",
    description: "Building scalable web applications, REST APIs, and software solutions with Java, Python, and modern technologies.",
  },
};

// JSON-LD structured data for Google indexing
const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Shovon Dey",
  "jobTitle": "Software Development Engineer",
  "url": "https://shovondey.dev",
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "Chandigarh University",
    "sameAs": "https://www.cuchd.in/"
  },
  "sameAs": [
    "https://github.com/shovon-dey",
    "https://linkedin.com/in/shovondey"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased font-sans`}
      >
        <ScrollProgress />
        <ParticlesBackground />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

