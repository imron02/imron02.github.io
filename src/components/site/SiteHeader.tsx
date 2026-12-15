import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { SECTION_IDS } from "../../data/locales/messages";
import { getProfileCopy } from "../../data/locales/profile";
import { asset } from "../../lib/asset";
import { cn } from "../../lib/cn";
import { useLocale } from "../../lib/locale";
import { CV_FILENAME, CV_PATH } from "../../lib/cv";
import LanguagePicker from "./LanguagePicker";

const CV_LINK =
  "items-center gap-1.5 rounded-xs border border-primary/40 bg-tint-primary font-hud text-[10px] font-semibold tracking-[0.14em] text-primary uppercase motion-safe:transition-[background-color,color,box-shadow] motion-safe:duration-150 hover:bg-[color-mix(in_srgb,var(--color-primary)_12%,transparent)] hover:shadow-[0_0_14px_var(--color-glow-primary)]";

const FeedbackToggle = lazy(() => import("../ui/FeedbackToggle"));

interface SiteHeaderProps {
  active: string;
}

export default function SiteHeader({ active }: SiteHeaderProps) {
  const { locale, messages } = useLocale();
  const copy = getProfileCopy(locale);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    panel?.querySelector<HTMLAnchorElement>("a[href]")?.focus();

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPointerDown = (event: PointerEvent): void => {
      const target = event.target instanceof Node ? event.target : null;
      if (!target) return;
      if (panel?.contains(target) || triggerRef.current?.contains(target)) return;
      closeMenu(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, closeMenu]);

  return (
    <header className="sticky top-0 z-40 mt-3 rounded-m border border-border bg-surface/80 px-4 py-3 shadow-[0_12px_40px_var(--color-shadow-panel)] backdrop-blur-md xs:px-0.5 sm:mt-5 sm:px-5">
      <div className="flex flex-nowrap items-center gap-2 xs:gap-0.5 lg:gap-x-2 xl:gap-x-6">
        <a
          href="#home"
          data-magnetic="0.16"
          className="flex min-w-0 shrink-0 items-center gap-2 font-display text-[12px] font-bold tracking-[0.03em] whitespace-nowrap text-text-primary uppercase xs:gap-1 xs:text-[11px] xs:tracking-[0.02em] sm:text-[15px] sm:tracking-[0.04em]"
        >
          <span
            className="grid size-6 place-items-center rounded-xs border border-primary/50 bg-tint-primary text-[10px] text-primary shadow-[0_0_14px_var(--color-glow-primary)] xs:size-5 xs:text-[9px]"
            aria-hidden="true"
          >
            ◆
          </span>
          Imron<span className="text-primary">::</span>World
        </a>

        <nav
          aria-label={messages.shell.primaryNav}
          className="mx-auto hidden items-center gap-1 lg:flex"
        >
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={id === active ? "location" : undefined}
              className={
                id === active
                  ? "rounded-xs border border-primary/40 bg-tint-primary px-2.5 py-2 font-hud text-[10px] font-semibold tracking-[0.16em] text-primary uppercase shadow-[0_0_18px_var(--color-glow-primary)] xl:px-3.5"
                  : "rounded-xs px-2.5 py-2 font-hud text-[10px] font-medium tracking-[0.16em] text-text-secondary uppercase transition-[color,background-color] duration-150 hover:bg-surface-elevated hover:text-text-primary xl:px-3.5"
              }
            >
              {messages.nav[id]}
            </a>
          ))}
        </nav>

        <span className="ml-auto flex min-w-0 shrink-0 items-center gap-1.5 rounded-full border border-success/30 bg-tint-success px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-success uppercase xs:gap-1 xs:px-1.5 xs:text-[9px] xs:tracking-[0.08em] lg:ml-0">
          <span className="relative grid size-1.5 place-items-center" aria-hidden="true">
            <span className="absolute size-1.5 rounded-full bg-success motion-safe:animate-status-ping" />
            <span className="size-1.5 rounded-full bg-success" />
          </span>
          <span className="sm:hidden lg:inline xl:hidden">
            {messages.shell.availabilityCompact}
          </span>
          <span className="hidden sm:inline lg:hidden xl:hidden">{copy.availability}</span>
        </span>

        <a
          href={asset(CV_PATH)}
          download={CV_FILENAME}
          aria-label={messages.shell.cvName}
          className={cn(CV_LINK, "hidden shrink-0 px-2.5 py-2 lg:inline-flex")}
        >
          <Download size={13} aria-hidden="true" />
          <span className="hidden xl:inline">{messages.shell.cv}</span>
        </a>

        <div className="hidden lg:flex">
          <LanguagePicker compact />
        </div>
        <Suspense fallback={<span aria-hidden="true" className="block size-7.5 shrink-0" />}>
          <FeedbackToggle />
        </Suspense>

        <button
          ref={triggerRef}
          type="button"
          className="grid size-9 shrink-0 place-items-center rounded-xs border border-border bg-surface-elevated text-text-secondary lg:hidden"
          aria-expanded={open}
          aria-controls="site-mobile-menu"
          aria-label={open ? messages.shell.menuClose : messages.shell.menuOpen}
          onClick={() => (open ? closeMenu() : setOpen(true))}
        >
          {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="site-mobile-menu"
        ref={panelRef}
        hidden={!open}
        className={cn(
          "mt-3 flex max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto border-t border-border-subtle pt-3 lg:hidden",
          !open && "hidden",
        )}
      >
        {SECTION_IDS.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={id === active ? "location" : undefined}
            onClick={() => closeMenu(false)}
            className={
              id === active
                ? "flex min-h-11 items-center rounded-xs border border-primary/40 bg-tint-primary px-3 py-2 font-hud text-[10px] font-semibold tracking-[0.14em] text-primary uppercase"
                : "flex min-h-11 items-center rounded-xs px-3 py-2 font-hud text-[10px] font-medium tracking-[0.14em] text-text-secondary uppercase hover:bg-surface-elevated hover:text-text-primary"
            }
          >
            {messages.nav[id]}
          </a>
        ))}
        <LanguagePicker />
        <a
          href={asset(CV_PATH)}
          download={CV_FILENAME}
          aria-label={messages.shell.cvName}
          onClick={() => closeMenu()}
          className={cn(CV_LINK, "mt-1 flex min-h-11 justify-between px-3 py-2.5")}
        >
          <span>{messages.shell.cv}</span>
          <Download size={14} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
