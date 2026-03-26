import "./globals.css";

export const metadata = {
  title: "Next.js News Portal",
  description:
    "A modern news portal built with Next.js, React, and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
