"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavItem } from "@/types";
import Icon from "./Icon";

interface NavbarClientProps {
  menu?: NavItem[];
  logoUrl?: string;
  phone: string;
  email: string;
  social?: { title: string; url: string; icon: string | null }[];
  children?: React.ReactNode;
}

const linkClass =
  "block border-b-2 border-transparent py-2 font-head text-[.92rem]/[normal] font-semibold text-ink no-underline hover:border-(--color-blue) aria-[current]:border-blue aria-[current]:text-blue-deep";

export default function NavbarClient({ menu = [], phone, email, social = [], logoUrl, children }: NavbarClientProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-[70] border-b border-line bg-white">
      <div className="bg-blue-deep text-[.8rem] text-white">
        <div className="wrap flex justify-between gap-4 py-[.3rem]">
          <span className="phone:hidden">
            Industrial raw materials, Nepal. Since <span className="mono">2058 BS</span>
          </span>
          <span className="mono ml-auto flex flex-wrap items-center justify-end">
            <span className="flex items-center gap-3">
              {social.map(({ title, url, icon }) =>
                url && icon ? (
                  <a key={title} className="text-white no-underline" href={url} target="_blank" rel="noopener noreferrer" aria-label={title}>
                    <Icon name={icon} />
                  </a>
                ) : null,
              )}
            </span>
            <a className="ml-6 text-white no-underline phone:ml-3" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
            <a className="ml-6 text-white no-underline" href={`mailto:${email}`}>{email}</a>
          </span>
        </div>
      </div>
      <div className="wrap relative flex min-h-[72px] items-center gap-6 phone:flex-wrap phone:gap-[.6rem] phone:py-2">
        <Link href="/" className="mr-auto flex items-center gap-[.65rem] font-head text-[1.3rem]/[1.1] font-bold text-ink no-underline">
          <Image src={logoUrl || "/dakali.png"} alt="" width={220} height={100} priority className="h-auto w-[220px] flex-none" />

        </Link>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="nav"
          className="hidden cursor-pointer rounded-sm border border-edge bg-white px-[.9rem] py-[.55rem] font-head text-[.9rem]/[normal] font-semibold text-ink nav:block"
        >
          Menu
        </button>
        <nav
          id="nav"
          aria-label="Main"
          className={`nav:absolute nav:inset-x-0 nav:top-full nav:border-b nav:border-line nav:bg-white nav:px-5 nav:pt-2 nav:pb-4 ${open ? "" : "nav:hidden"}`}
        >
          <ul className="flex gap-6 nav:flex-col nav:gap-0">
            {menu.map(({ id, title, link, linktype }) => {
              const external = String(linktype) === "1";
              return (
                <li key={id}>
                  <Link
                    href={link}
                    className={linkClass}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-current={!external && (link === "/" ? pathname === "/" : pathname.startsWith(link)) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      {children}
    </header>
  );
}
