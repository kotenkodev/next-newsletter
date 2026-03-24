"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface Props {
  href: string;
  children: React.ReactNode;
}

export default function NavLink({ href, children }: Props) {
  const path = usePathname();

  return (
    <Link className={path.startsWith(href) ? "active" : ""} href={href}>
      {children}
    </Link>
  );
}
