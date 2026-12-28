import type { Metadata } from "next";

// Every page is a plain file in public/. Next.js only serves them.
export const metadata: Metadata = { title: "Anvitha" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
