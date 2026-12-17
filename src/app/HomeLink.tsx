"use client";
import Link from "next/link";
import type { ReactNode } from "react";

export function HomeLink({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href="/" prefetch={false} className={className}>
      {children}
    </Link>
  );
}
