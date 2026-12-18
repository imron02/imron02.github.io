import { useLayoutEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  House,
  Smartphone,
  Monitor,
  Server,
  Brain,
  Mail,
  Database,
  FileText,
  Braces,
} from "lucide-react";
import { chapters, example } from "../data/story";
import { useLocale } from "../lib/locale";
import { asset } from "../lib/asset";
import { CV_PATH, CV_FILENAME } from "../lib/cv";
import type { Mode } from "./progress";
import Mobile from "./Mobile";
import styles from "./Story.module.css";
const icons = [House, Smartphone, Monitor, Server, Brain, Mail];
export function ChapterNav({ index }: { index: number }) {
  const { locale } = useLocale();
  return (
    <nav className={styles.nav} aria-label={chapters[index]!.name[locale]}>
      {chapters.map(({ id, name }, i) => {
        const Icon = icons[i]!;
        return (
          <a
            key={id}
            href={"#" + id}
            aria-label={`0${i + 1} ${name[locale]}`}
            aria-current={i === index ? "step" : undefined}
          >
            {i === index - 1 && <ArrowLeft />}
            <Icon size={16} />0{i + 1} <span>{name[locale]}</span>
            {i === index + 1 && <ArrowRight />}
          </a>
        );
      })}
    </nav>
  );
}
function Dashboard() {
  const { locale } = useLocale();
  const [month, setMonth] = useState(false);
  return (
    <div className={styles.panel}>
      <button aria-pressed={month} onClick={() => setMonth(!month)}>
        {month ? "April" : "Feb"} 2026 ⇄
      </button>
      {(month ? [25, 80, 43] : [70, 38, 95, 60]).map((value, i) => (
        <div key={i}>
          <span>
            {i + 1} · {month ? "Apr" : "Feb"}
          </span>
          <div className="h-3 rounded-xs bg-story" style={{ width: value + "%" }} />
        </div>
      ))}
      <small>{locale === "id" ? "Ilustrasi transaksi" : "Sample transactions"}</small>
    </div>
  );
}
export default function Story({ mode, onFail }: { mode: Mode; onFail: () => void }) {
  const { locale, messages } = useLocale();
  useLayoutEffect(() => {
    let frame = 0;
    function navigate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = document.getElementById(location.hash.slice(1));
        if (!el) return;
        if (el.id.startsWith("project-")) {
          const detail = el.querySelector("details");
          if (detail) detail.open = true;
        }
        el.scrollIntoView();
        const target = el.querySelector<HTMLElement>("h1,h2") ?? el;
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      });
    }
    navigate();
    window.addEventListener("hashchange", navigate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", navigate);
    };
  }, []);
  return (
    <div className={styles.story}>
      {chapters.map((chapter, index) => {
        const { id, title, name, body } = chapter;
        if (id === "contact") return null;
        const nav = <ChapterNav index={index} />;
        if (id === "mobile") return <Mobile key={id} mode={mode} onFail={onFail} nav={nav} />;
        return (
          <section key={id} id={id} className={styles.stage}>
            <div className={styles.visual}>
              {id === "home" ? (
                <picture>
                  <source media="(max-width:639px)" srcSet={asset("images/workspace-640.webp")} />
                  <img fetchPriority="high" src={asset("images/workspace.webp")} alt="" />
                </picture>
              ) : id === "web" ? (
                <Dashboard />
              ) : id === "backend" ? (
                <div className={styles.diagram}>
                  <small>{example.request[locale]} →</small>
                  <div className={styles.nodes}>
                    {[Smartphone, Braces, Server, Database].map((Icon, i) => (
                      <div key={i}>
                        <Icon size={28} />
                        {["App", "API", "Frappe", "DB"][i]}
                      </div>
                    ))}
                  </div>
                  <small>← {example.response[locale]}</small>
                </div>
              ) : (
                <div className={styles.diagram}>
                  <small>{example.reference[locale]} · 02</small>
                  <div className={styles.document}>
                    <FileText size={28} />
                    <strong>{example.source[locale]}</strong>
                    <p>{example.passage[locale]}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <small>RAG →</small>
                    {example.answer[locale]}
                  </div>
                </div>
              )}
            </div>
            <div className={styles.copy}>
              <small>
                0{index + 1} / 06 · {name[locale]}
                {id === "home" && (locale === "id" ? " · 10+ tahun" : " · 10+ years")}
              </small>
              {id === "home" ? (
                <>
                  <h1 tabIndex={-1}>{title}</h1>
                  <em>Software Engineer</em>
                </>
              ) : (
                <h2 tabIndex={-1}>{title}</h2>
              )}
              <p>{body[locale]}</p>
              <div className={styles.links}>
                {id === "home" ? (
                  <>
                    <a className={styles.cta} href="#mobile">
                      {locale === "id" ? "Lihat proyek" : "View projects"} <ArrowRight size={18} />
                    </a>
                    <a href={asset(CV_PATH)} download={CV_FILENAME}>
                      <Download size={16} />
                      {messages.shell.cv}
                    </a>
                  </>
                ) : (
                  <a href={"#project-" + chapter.project}>
                    {locale === "id" ? "Detail proyek" : "Project details"} ↗
                  </a>
                )}
              </div>
            </div>
            {nav}
          </section>
        );
      })}
    </div>
  );
}
