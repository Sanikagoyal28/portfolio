import { profile } from "@/data/content";
import { CONTAINER } from "@/components/layout/Section";
import CommandPalette from "./CommandPalette";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-[14px]">
      <nav aria-label="Main" className={`${CONTAINER} flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-3`}>
        <a href="#top" className="flex min-h-11 items-center text-[15px] font-semibold tracking-[-0.01em]">
          {profile.firstName} {profile.lastName}
        </a>
        <div className="order-3 -mb-1 flex w-full items-center gap-x-6 overflow-x-auto text-sm whitespace-nowrap [scrollbar-width:none] md:order-none md:mb-0 md:w-auto md:gap-x-7 md:overflow-visible">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="lnk flex min-h-10 items-center text-muted md:min-h-11">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <CommandPalette />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
