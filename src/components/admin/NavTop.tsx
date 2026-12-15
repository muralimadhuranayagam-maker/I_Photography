"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NewEnquiries } from "./NewEnquiries";

export function NavTop() {
  const onDashboard = usePathname() === "/admin";
  return (
    <div className="ip-nav-top">
      <NewEnquiries />
      <Link href="/admin" className="ip-nav-brand" aria-label="Go to dashboard">
        <Image
          src="/brand/iphotographz-logo.png"
          alt="IPHOTOGRAPHZ, Ordinary Staysout"
          width={447}
          height={81}
          priority
        />
      </Link>
      <Link
        href="/admin"
        id="nav-dashboard"
        className="nav__link"
        aria-current={onDashboard ? "page" : undefined}
      >
        {onDashboard && <div className="nav__link-indicator" />}
        <span className="nav__link-label">Dashboard</span>
      </Link>
    </div>
  );
}
