export default function HoloCoreFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center @container-size">
      <div className="relative size-[min(82cqw,82cqh)] rounded-full border border-secondary-soft/35 bg-[radial-gradient(circle_at_36%_30%,var(--color-surface-hover),var(--color-surface)_65%,var(--color-bg))] shadow-[0_0_2rem_var(--color-glow-neon-secondary)]">
        <div className="absolute inset-x-[29%] inset-y-0 rounded-full border-x border-neon-secondary/20" />
        <div className="absolute inset-x-0 inset-y-[31%] rounded-full border-y border-neon-secondary/20" />
      </div>
    </div>
  );
}
