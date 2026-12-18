import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { layers, chapters } from "../data/story";
import { useLocale } from "../lib/locale";
import { clamp, pose, type Mode } from "./progress";
import { screens } from "./screens";
import type { Signal } from "../three/Phone";
import styles from "./Story.module.css";
const Phone = lazy(() => import("../three/Phone"));
class Fallback extends Component<{ children: ReactNode; onFail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Mobile({
  mode,
  onFail,
  nav,
}: {
  mode: Mode;
  onFail: () => void;
  nav: ReactNode;
}) {
  const { locale } = useLocale();
  const [images] = useState(screens);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(-1);
  const section = useRef<HTMLElement>(null);
  const signal = useRef<Signal>({ value: 0, events: new EventTarget() });
  const animated = mode !== "static";
  useEffect(() => {
    if (!animated) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-12px" },
    );
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, [animated]);
  useLayoutEffect(() => {
    const el = section.current!;
    const panel = el.firstElementChild as HTMLElement;
    const distance = () => el.offsetHeight - panel.offsetHeight;
    const update = () => {
      const p = clamp((64 - el.getBoundingClientRect().top) / Math.max(1, distance()));
      if (p === signal.current.value) return;
      signal.current.value = p;
      signal.current.events.dispatchEvent(new Event("draw"));
      setActive(pose(p).active);
    };
    if (!animated) return;
    update();
    const resize = new ResizeObserver(update);
    resize.observe(el);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [animated, locale]);
  function select(i: number) {
    if (!animated) {
      const next = active === i ? -1 : i;
      signal.current.value = next < 0 ? 0 : (layers[i]!.start + layers[i]!.end) / 2;
      setActive(next);
      return;
    }
    const el = section.current!;
    const step = layers[i]!;
    window.scrollBy(
      0,
      el.getBoundingClientRect().top -
        64 +
        ((el.offsetHeight - el.firstElementChild!.clientHeight) * (step.start + step.end)) / 2,
    );
  }
  const layer = layers[active];
  const poster = <img className={styles.screen} src={images[Math.max(active, 0)]} alt="" />;
  return (
    <section
      id="mobile"
      ref={section}
      className={animated ? styles.track : undefined}
      aria-labelledby="phone-title"
    >
      <div className={styles.stage}>
        <div className={styles.visual} aria-hidden="true">
          {near && animated ? (
            <Fallback onFail={onFail}>
              <Suspense fallback={poster}>
                <Phone
                  signal={signal}
                  images={images}
                  active={active}
                  onFail={onFail}
                  lite={mode === "lite"}
                />
              </Suspense>
            </Fallback>
          ) : (
            poster
          )}
          <small>
            {locale === "id" ? "Prototipe · Ilustrasi antarmuka" : "Prototype · Illustrative UI"}
          </small>
        </div>
        <div className={styles.copy}>
          <small>02 / 06 · Mobile</small>
          <h2 id="phone-title" tabIndex={-1}>
            {chapters[1].title}
          </h2>
          <p aria-live="polite">
            {animated && layer ? layer.body[locale] : chapters[1].body[locale]}
          </p>
          <div className={styles.layers}>
            {layers.map((step, i) => (
              <div key={step.node}>
                <button
                  aria-pressed={animated ? active === i : undefined}
                  aria-expanded={!animated ? active === i : undefined}
                  onClick={() => select(i)}
                >
                  {step.title[locale]}
                </button>
                {!animated && active === i && <p>{step.body[locale]}</p>}
              </div>
            ))}
          </div>
          <div className={styles.links}>
            <a href="#project-q001">Alfamind ↗</a>
            <a href="#project-q002">Corom ↗</a>
          </div>
        </div>
        {nav}
      </div>
    </section>
  );
}
