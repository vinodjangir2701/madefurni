"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useIconHover } from "@animateicons/react";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  MenuIcon,
  UploadIcon,
  UserIcon,
} from "@animateicons/react/lucide";
import { Button } from "./ui/Button";
import { Drawer } from "./ui/Drawer";
import { axiosClient } from "@/utils/helper";

// `children` wale link par dropdown banta hai
const NAV_LINKS = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Hall", href: "/services/full-home-furniture" },
      { label: "Modular Kitchen", href: "/services/modular-kitchen" },
      { label: "Wardrobes", href: "/services/modular-wardrobes" },
      { label: "Bedroom", href: "/services/bedroom-furniture" },
      { label: "Office", href: "/services/office-furniture" },
      { label: "Window", href: "/services/window-doors" },
      { label: "Doors", href: "/services/window-doors" },
      { label: "Sofas", href: "/services" }, // abhi Sofa ki alag service nahi hai
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "Rates", href: "/estimate" },
  { label: "Projects", href: "/projects" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Blog", href: "/resources" },
      { label: "Before & After", href: "/projects" },
      { label: "Testimonial", href: "/reviews" },
      { label: "Faqs", href: "/faq" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

const desktopItem = "flex items-center gap-1 text-sm font-medium text-ink/80 hover:text-ink";
const mobileItem =
  "flex w-full items-center gap-1.5 rounded-md px-2 py-2.5 text-sm font-medium text-ink hover:bg-surface-off";

function DesktopDropdown({ item }) {
  const [open, setOpen] = useState(false);
  const { ref, triggerProps } = useIconHover();
  const menuId = `menu-${item.label.toLowerCase()}`;

  return (
    <div
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        {...triggerProps}
        aria-expanded={open}
        aria-controls={menuId}
        // mouse: hover se khulta hai; touch / keyboard: click se toggle
        onClick={(e) => setOpen((v) => (e.nativeEvent.pointerType === "mouse" ? true : !v))}
        className={`${desktopItem} py-2`}
      >
        {item.label}
        <ChevronDownIcon
          ref={ref}
          size={16}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* pt-4 se button aur menu ke beech hover nahi tootta */}
      <div id={menuId} className={`absolute left-0 top-full pt-4 ${open ? "block" : "hidden"}`}>
        <ul className="min-w-56 rounded-lg bg-white px-4 py-4 shadow-elevated">
          {item.children.map((child) => (
            <li key={child.label}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                className="block whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface-off hover:text-brand-red"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileDropdown({ item, onNavigate }) {
  const [open, setOpen] = useState(false);
  const { ref, triggerProps } = useIconHover({ trigger: "click" });

  return (
    <div>
      <button
        type="button"
        {...triggerProps}
        aria-expanded={open}
        onClick={(e) => {
          triggerProps.onClick(e);
          setOpen((v) => !v);
        }}
        className={`${mobileItem} justify-between`}
      >
        {item.label}
        <ChevronDownIcon
          ref={ref}
          size={16}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="ml-3 border-l border-ink/10 pl-2">
          {item.children.map((child) => (
            <li key={child.label}>
              <Link href={child.href} onClick={onNavigate} className={mobileItem}>
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [customerName, setCustomerName] = useState(null);
  const account = useIconHover();
  const upload = useIconHover();
  const menu = useIconHover();

  useEffect(() => {
    axiosClient
      .get("/api/account/me")
      .then(({ data }) => setCustomerName(data?.name ?? null))
      .catch(() => setCustomerName(null));
  }, []);

  const accountHref = customerName ? "/account" : "/account/login";
  const accountLabel = customerName ? `Hi, ${customerName.split(" ")[0]}` : "Sign In";
  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white">
      <div className="mx-auto flex max-w-content items-center justify-between px-4 py-3 lg:px-6 lg:pr-0">
        <Link href="/" className="flex flex-col leading-tight">
          <Image
            src="/images/madefurni-logo.svg"
            alt="Made Furni"
            unoptimized
            width={100}
            height={100}
            className="w-[130px]"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <DesktopDropdown key={link.label} item={link} />
            ) : (
              <Link key={link.label} href={link.href} className={desktopItem}>
                {link.label}
              </Link>
            ),
          )}
          <Link
            href={accountHref}
            {...account.triggerProps}
            className={`${desktopItem} gap-1.5`}
          >
            <UserIcon ref={account.ref} size={16} />
            {accountLabel}
          </Link>
        </nav>

        <Link
          href="/upload-damage-photo"
          {...upload.triggerProps}
          className="hidden items-center gap-2 rounded-md border border-brand-red px-4 py-2 text-sm font-medium text-brand-red hover:bg-brand-red/5 lg:inline-flex"
        >
          <UploadIcon ref={upload.ref} size={16} />
          Upload Damage Photo
        </Link>

        <button
          type="button"
          {...menu.triggerProps}
          className="text-ink lg:hidden"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <MenuIcon ref={menu.ref} size={24} />
        </button>
      </div>

      <Drawer open={mobileOpen} onClose={closeMobile} title="Menu" side="right">
        <nav className="flex flex-col gap-1" aria-label="Primary mobile">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <MobileDropdown key={link.label} item={link} onNavigate={closeMobile} />
            ) : (
              <Link key={link.label} href={link.href} onClick={closeMobile} className={mobileItem}>
                {link.label}
              </Link>
            ),
          )}
          <Link href={accountHref} onClick={closeMobile} className={mobileItem}>
            <UserIcon size={16} />
            {accountLabel}
          </Link>
        </nav>
        <div className="mt-4 flex flex-col gap-2">
          <Button href="/upload-damage-photo" variant="outline" size="sm">
            <UploadIcon size={16} />
            Upload Damage Photo
          </Button>
          <Button href="/book-carpenter" variant="primary" size="sm">
            Book Carpenter
            <ArrowRightIcon size={16} />
          </Button>
        </div>
      </Drawer>
    </header>
  );
}
