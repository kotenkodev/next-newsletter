export const metadata = {
  title: "Next.js News Portal",
  description:
    "A modern news portal built with Next.js, React, and TypeScript.",
};

export default function MarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <main>{children}</main>;
}
