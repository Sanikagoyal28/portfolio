"use client";

import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { profile } from "@/data/content";
import { copyText } from "@/lib/copyText";

interface Action {
  label: string;
  group: "Section" | "Action" | "Link";
  run: () => void;
}

/**
 * "Search" button plus a small command palette: type to jump to a section,
 * switch theme, copy the email address or open a profile link.
 * Opens with the button or ⌘K / Ctrl+K.
 *
 * The dialog is portalled to <body>: the sticky header uses backdrop-filter,
 * which would otherwise trap a fixed overlay inside the header box.
 */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const openPalette = useCallback(() => {
    setQuery("");
    setActive(0);
    setOpen(true);
  }, []);

  // ⌘K / Ctrl+K toggles the palette from anywhere on the page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else openPalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, openPalette]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const actions = useMemo<Action[]>(() => {
    const go = (id: string) => () => {
      close();
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
    };
    const ext = (url: string) => () => {
      close();
      window.open(url, "_blank", "noopener");
    };
    const social = (label: string) => profile.socials.find((s) => s.label === label)?.href ?? "";
    return [
      { label: "About", group: "Section", run: go("about") },
      { label: "Experience", group: "Section", run: go("experience") },
      { label: "Selected work", group: "Section", run: go("work") },
      { label: "Toolkit", group: "Section", run: go("toolkit") },
      { label: "Contact", group: "Section", run: go("contact") },
      {
        label: isDark ? "Switch to light theme" : "Switch to dark theme",
        group: "Action",
        run: () => {
          close();
          setTheme(isDark ? "light" : "dark");
        },
      },
      {
        label: "Copy email address",
        group: "Action",
        run: () => {
          close();
          void copyText(profile.email);
        },
      },
      { label: "Résumé", group: "Link", run: ext(profile.resumeUrl) },
      { label: "LinkedIn", group: "Link", run: ext(social("LinkedIn")) },
      { label: "GitHub", group: "Link", run: ext(social("GitHub")) },
    ];
  }, [close, isDark, setTheme]);

  const needle = query.trim().toLowerCase();
  const matches = actions.filter((a) => `${a.label} ${a.group}`.toLowerCase().includes(needle));
  const current = matches.length ? Math.min(active, matches.length - 1) : 0;

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (matches.length) setActive((current + 1) % matches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (matches.length) setActive((current - 1 + matches.length) % matches.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      matches[current]?.run();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openPalette}
        aria-label="Search sections and links"
        className="ibtn flex h-11 items-center gap-2.5 rounded-full border border-line pr-3 pl-3 text-sm text-fg"
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded-md border border-line px-1.5 font-mono text-[11px] text-muted sm:inline">⌘K</kbd>
      </button>

      {open
        ? createPortal(
        <div
          onClick={close}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--overlay)] px-5 pt-[120px] pb-5 backdrop-blur-sm"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            onClick={(e) => e.stopPropagation()}
            className="pop flex w-full max-w-[560px] flex-col overflow-hidden rounded-[18px] border border-line bg-surface text-fg shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-[18px]">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <label htmlFor="cmd-input" className="sr-only">
                Search sections, actions and links
              </label>
              <input
                ref={inputRef}
                id="cmd-input"
                type="text"
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Type to search — sections, links, actions…"
                className="h-[60px] min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-muted"
              />
              <span className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">esc</span>
            </div>
            <div role="listbox" aria-label="Results" className="flex max-h-[380px] flex-col gap-0.5 overflow-y-auto p-2">
              {matches.map((a, i) => (
                <button
                  key={a.label}
                  type="button"
                  role="option"
                  aria-selected={i === current}
                  onClick={a.run}
                  onMouseEnter={() => setActive(i)}
                  className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-[10px] px-3 text-left text-[15px] text-fg ${
                    i === current ? "bg-chip" : "bg-transparent"
                  }`}
                >
                  <span>{a.label}</span>
                  <span className="font-mono text-[11px] text-muted">{a.group}</span>
                </button>
              ))}
              {matches.length === 0 ? (
                <p className="px-3 py-4 text-[15px] text-muted">Nothing matches “{query}”.</p>
              ) : null}
            </div>
            <div className="flex gap-4 border-t border-line px-[18px] py-2.5 font-mono text-[11px] text-muted">
              <span>↑ ↓ to move</span>
              <span>↵ to open</span>
            </div>
          </div>
        </div>,
            document.body,
          )
        : null}
    </>
  );
}
