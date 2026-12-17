"use client";
import Link from "next/link";
import type { ReactNode } from "react";

// The remaining page scripts own document listeners, timers and global names.
// A fresh document prevents a previous controller from affecting the landing page.
export function HomeLink({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href="/"
      prefetch={false}
      className={className}
      onNavigate={(event) => {
        event.preventDefault();
        window.location.assign("/");
      }}
    >
      {children}
    </Link>
  );
}
