import { asset } from "../../lib/asset";
import { useEffect, useRef } from "react";
import { Maximize2, Play } from "lucide-react";
import Button from "../../components/ui/Button";
import IconButton from "../../components/ui/IconButton";
import { profile } from "../../data/profile";
import { getProfileCopy } from "../../data/locales/profile";
import { useLocale } from "../../lib/locale";
import { getLoadedMotion } from "../../lib/motion/loadMotion";

const { reel } = profile;

type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

let previousOverflow = "";

function lockScroll(): void {
  previousOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";
}

function unlockScroll(): void {
  document.documentElement.style.overflow = previousOverflow;
}

function requestVideoFullscreen(video: FullscreenVideo): void {
  if (typeof video.webkitEnterFullscreen === "function") {
    try {
      video.webkitEnterFullscreen();
      return;
    } catch {
      /* fall through to the standard API */
    }
  }

  try {
    const request = video.requestFullscreen?.bind(video);
    if (request) void request().catch(() => {});
  } catch {
    /* fullscreen is a progressive enhancement */
  }
}

/**
 * Portrait showreel for the About section. The reel never autoplays or opens
 * itself: the play control opens a modal that offers fullscreen or inline
 * playback, and that click doubles as the user gesture browsers require for
 * audible playback.
 */
export default function AboutReel() {
  const { locale, messages } = useLocale();
  const copy = getProfileCopy(locale);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => () => unlockScroll(), []);
  useEffect(() => {
    getLoadedMotion()?.refreshMotion();
  }, []);

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    lockScroll();
  };

  const startPlayback = (video: HTMLVideoElement) => {
    video.muted = false;
    video.volume = 1;
    void video.play().catch(() => {
      /* native controls remain available if playback is blocked */
    });
  };

  const closeDialog = () => dialogRef.current?.close();

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    requestVideoFullscreen(video);
    closeDialog();
    startPlayback(video);
  };

  const handleInlinePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    startPlayback(video);
    closeDialog();
  };

  return (
    <div className="relative mx-auto w-full max-w-90">
      <div className="relative overflow-hidden rounded-l border border-border bg-surface shadow-[0_30px_90px_var(--color-shadow-panel)]">
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-4 py-2.5">
          <span className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
            <span
              className="size-1.5 shrink-0 rounded-full bg-primary motion-safe:animate-glow-pulse"
              aria-hidden="true"
            />
            <span className="truncate">{reel.title}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="rounded-xs border border-secondary/30 bg-tint-secondary px-2 py-0.5 font-hud text-[9px] font-bold tracking-[0.12em] text-secondary uppercase">
              {reel.durationLabel}
            </span>
            <IconButton
              label={messages.shell.showreelPlay}
              size="sm"
              aria-haspopup="dialog"
              onClick={openDialog}
              icon={<Play size={13} aria-hidden="true" />}
            />
          </span>
        </div>

        <div className="relative bg-bg">
          <video
            ref={videoRef}
            className="block h-auto w-full"
            width={720}
            height={1280}
            controls
            playsInline
            preload="none"
            poster={asset(reel.poster)}
            aria-label={messages.shell.showreelName.replace("{title}", reel.title)}
          >
            <source src={asset(reel.src)} type="video/mp4" />
          </video>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border-subtle px-4 py-2.5">
          <span className="flex min-w-0 items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-neon-secondary uppercase">
            <span className="size-1 shrink-0 rounded-full bg-success" aria-hidden="true" />
            <span className="truncate">
              {profile.locationShort} · {profile.utcOffsetLabel}
            </span>
          </span>
          <span className="shrink-0 font-mono text-[9px] tracking-[0.14em] text-text-muted uppercase">
            {copy.workMode}
          </span>
        </div>
      </div>

      <span
        className="pointer-events-none absolute -inset-px -z-10 rounded-l bg-[linear-gradient(135deg,var(--color-neon-primary),transparent_45%,var(--color-neon-secondary))] opacity-30 blur-md"
        aria-hidden="true"
      />

      <dialog
        ref={dialogRef}
        aria-labelledby="about-reel-dialog-title"
        aria-describedby="about-reel-dialog-description"
        onClose={unlockScroll}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        className="m-auto w-[min(92vw,30rem)] max-w-none rounded-l border border-border bg-surface p-0 text-text-primary shadow-[0_40px_120px_var(--color-shadow-panel)]"
      >
        <div className="overflow-hidden rounded-l">
          <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-3">
            <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-neon-secondary uppercase">
              <span
                className="size-1.5 rounded-full bg-primary motion-safe:animate-glow-pulse"
                aria-hidden="true"
              />
              {"//"} {messages.shell.showreelNowPlaying}
            </span>
            <span className="shrink-0 rounded-xs border border-secondary/30 bg-tint-secondary px-2 py-0.5 font-hud text-[9px] font-bold tracking-[0.12em] text-secondary uppercase">
              {reel.durationLabel}
            </span>
          </div>

          <div className="px-5 py-6 sm:px-6">
            <h3
              id="about-reel-dialog-title"
              className="font-display text-[clamp(1.4rem,4vw,1.9rem)] font-black tracking-tight text-text-primary uppercase"
            >
              {reel.title}
            </h3>
            <p
              id="about-reel-dialog-description"
              className="mt-2 text-[13px] leading-relaxed text-text-secondary"
            >
              {messages.shell.showreelDescription}
            </p>

            <div className="mt-6 grid gap-2.5" data-no-feedback>
              <Button
                variant="primary"
                icon={<Maximize2 className="size-4" />}
                onClick={handleFullscreen}
                className="w-full"
              >
                {messages.shell.showreelFullscreen}
              </Button>
              <Button
                variant="secondary"
                icon={<Play className="size-4" />}
                onClick={handleInlinePlay}
                className="w-full"
              >
                {messages.shell.showreelInline}
              </Button>
              <Button variant="ghost" onClick={closeDialog} className="w-full">
                {messages.shell.showreelClose}
              </Button>
            </div>

            <p className="mt-4 text-center font-mono text-[9px] tracking-[0.14em] text-text-muted uppercase">
              {messages.shell.showreelSound}
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
