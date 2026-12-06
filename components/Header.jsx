"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";

const LINKS = [
  { href: "/", label: "Home", nav: "home" },
  { href: "/about", label: "About", nav: "about" },
  { href: "/work", label: "Our work", nav: "work" },
  { href: "/impact", label: "Impact", nav: "impact" },
  { href: "/partner", label: "Partner with us", nav: "partner" },
  { href: "/get-involved", label: "Get involved", nav: "get-involved" },
];

function currentNav(pathname) {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/donate")) return "donate";
  const hit = LINKS.find((l) => l.href !== "/" && pathname.startsWith(l.href));
  return hit?.nav ?? "";
}

export default function Header() {
  const pathname = usePathname();
  const active = currentNav(pathname);
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link className="brand" href="/" aria-label="Aashna by Rahul, home">
          <span className="brand-mark">
            <Icon name="paw" />
          </span>
          <span className="brand-name">aashna</span>
          <span className="brand-by">by Rahul</span>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <ul className={`nav-links${open ? " open" : ""}`} id="nav-links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active === link.nav ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="nav-donate">
            <Link
              href="/donate"
              aria-current={active === "donate" ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              Donate
            </Link>
          </li>
        </ul>
        <Link className="btn btn-accent nav-cta" href="/donate">
          <Icon name="heart" />
          Donate
        </Link>
      </div>
    </header>
  );
}
