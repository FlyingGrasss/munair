"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, FilePenLine, Landmark, MapPin, Menu, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DialogContent, DialogRoot, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const links: ReadonlyArray<{ href: string; label: string; icon: LucideIcon; match?: string[] }> = [
  { href: "/exec", label: "Our Executive Team", icon: UsersRound, match: ["/exec", "/team"] },
  { href: "/committees", label: "Our Committees & Academic Team", icon: Landmark },
  { href: "/organization", label: "Our Organizing Team", icon: Building2 },
  { href: "/apply", label: "Applications", icon: FilePenLine, match: ["/apply"] },
  { href: "/schedule", label: "Schedule & Venue & Transportation", icon: MapPin },
];

export default function SiteNav({ enabled }: { enabled: Record<string, boolean> }) {
  const pathname = usePathname();
  // State is keyed by pathname so it resets on navigation without a setState-in-effect.
  const [hiddenPath, setHiddenPath] = useState<string | null>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const hidden = hiddenPath === pathname;
  const open = openPath === pathname;
  const setOpen = (value: boolean) => setOpenPath(value ? pathname : null);

  useEffect(() => {
    const setHidden = (value: boolean) => setHiddenPath(value ? pathname : null);
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (y > 96 && delta > 4) setHidden(true);
        else if (y <= 96 || delta < -4) setHidden(false);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const isActive = (link: (typeof links)[number]) => {
    if (link.href === "/") return pathname === "/";
    const prefixes = link.match ?? [link.href];
    return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  };

  const visible = links.filter((link) => link.href !== "/apply" || enabled.applications !== false);

  return <header className={cn("site-header sticky top-0 z-50 text-white", hidden && "site-header--hidden")}>
    <div className="site-container flex h-[var(--nav-height)] items-center justify-between gap-4">
      <Link href="/" onClick={() => setOpen(false)} className="nav-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue-light)]" aria-label="MUNAIR home">
        <Image src="/design/instagram/stay-photo-transparent.png" alt="" width={1118} height={313} className="w-auto object-contain" priority /><span>MUNAIR</span>
      </Link>
      <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">{visible.map((link) => { const active = isActive(link); return <Link key={link.href} href={link.href} className={cn("text-[11px] font-extrabold uppercase tracking-[.15em] transition-colors hover:text-[var(--blue-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)]", active ? "text-[var(--blue-light)]" : "text-white/68")} aria-current={active ? "page" : undefined}>{link.label}</Link>; })}</nav>
      <div className="flex items-center gap-2.5">
        <DialogRoot open={open} onOpenChange={setOpen}>
          <DialogTrigger className="grid size-11 place-items-center border border-white/25 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue)] lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation-drawer"><Menu aria-hidden="true" size={21} /></DialogTrigger>
          <DialogContent id="mobile-navigation-drawer" title="Navigation" description="Move through MUNAIR’27." variant="drawer">
            <nav className="flex flex-col" aria-label="Mobile navigation">{visible.map((link) => { const Icon = link.icon; const active = isActive(link); return <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={cn("group flex min-h-12 items-center gap-3 border-t border-white/12 py-3 text-lg font-semibold transition-colors last:border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blue)]", active ? "text-[var(--blue-light)]" : "text-white hover:text-[var(--blue-light)]")} aria-current={active ? "page" : undefined}><Icon aria-hidden="true" className="size-[1.1rem] shrink-0" strokeWidth={1.8} /><span>{link.label}</span><ArrowUpRight aria-hidden="true" className="ml-auto size-4 opacity-45" /></Link>; })}</nav>
          </DialogContent>
        </DialogRoot>
      </div>
    </div>
  </header>;
}
