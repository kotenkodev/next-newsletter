import MainHeader from "@/components/Header";

export const metadata = {
  title: "Next.js News Portal",
  description:
    "A modern news portal built with Next.js, React, and TypeScript.",
};

export default function ContentLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div id="page">
      <MainHeader />
      {children}
    </div>
  );
}
