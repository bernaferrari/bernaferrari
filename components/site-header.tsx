"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { label: "Projects", href: "/projects" },
  { label: "Reforge", href: "/#reforge" },
  { label: "Demos", href: "/#demos" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6">
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-tight"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          Bernardo Ferrari
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1">
          <ul className="flex items-center sm:gap-1">
            {nav.map((item) => {
              const active = item.href === pathname;
              return (
                <li key={item.href} className={item.label === "Demos" || item.label === "Contact" ? "hidden sm:block" : undefined}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() =>
                      posthog.capture("nav_item_clicked", {
                        nav_item_name: item.label,
                        nav_item_path: item.href,
                      })
                    }
                    className={`inline-flex min-h-11 items-center rounded-md px-2 text-sm transition-colors duration-150 sm:px-3 ${
                      active ? "text-foreground" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
