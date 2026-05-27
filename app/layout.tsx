import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anvitha PR — Builder, learner, problem-solver",
  description:
    "Personal portfolio of Anvitha PR — IIT Patna undergrad building AI/ML systems, full-stack apps, and quant experiments.",
  openGraph: {
    title: "Anvitha PR — Builder, learner, problem-solver",
    description:
      "Personal portfolio of Anvitha PR — IIT Patna undergrad building AI/ML systems, full-stack apps, and quant experiments.",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anvitha PR — Builder, learner, problem-solver",
    description:
      "Personal portfolio of Anvitha PR — IIT Patna undergrad building AI/ML systems, full-stack apps, and quant experiments.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300..700;1,300..700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
