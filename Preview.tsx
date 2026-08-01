import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { ResumeData } from "../types";
import { SIDEBAR_TEMPLATES } from "../data";
import { IconEye, IconMaximize, IconPrinter, IconX, IconZoomIn, IconZoomOut } from "./ui";

export const PAPER_W = { A4: 794, Letter: 816 };
export const PAPER_H = { A4: 1123, Letter: 1055 };

const fontStack = (font: string) =>
  font === "serif"
    ? `Georgia, 'Times New Roman', serif`
    : font === "mono"
      ? `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
      : `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;

function Section({ title, children }: { title: string; children?: ReactNode }) {
  return children ? (
    <div className="cv-section">
      <div className="cv-section-title">{title}</div>
      {children}
    </div>
  ) : null;
}

function Bullets({ items }: { items: string[] }) {
  const lines = items.filter((t) => t && t.trim() !== "");
  if (lines.length === 0) return null;
  return (
    <div className="cv-bullets">
      {lines.map((l, i) => <div key={i}>{l}</div>)}
    </div>
  );
}

function BulletsFromText({ text }: { text: string }) {
  return <Bullets items={text.split("\n")} />;
}

/** Removes list entries where every field is empty — the CV never shows blank blocks. */
function filterFilled<T>(arr: T[]): T[] {
  return arr.filter((it) =>
    Object.values(it as Record<string, unknown>).some(
      (v) => typeof v === "string" && v.trim() !== ""
    )
  );
}

export function ResumePaper({ data }: { data: ResumeData }) {
  const { settings, personal } = data;
  const name = `${personal.firstName} ${personal.lastName}`.trim() || "Your Name";
  const isSidebar = SIDEBAR_TEMPLATES.includes(settings.template);
  const style = { "--cv-color": settings.color, fontFamily: fontStack(settings.font) } as CSSProperties;

  // Only keep entries that actually have information
  const education = filterFilled(data.education);
  const experience = filterFilled(data.experience);
  const skills = filterFilled(data.skills);
  const projects = filterFilled(data.projects);
  const certifications = filterFilled(data.certifications);
  const languages = filterFilled(data.languages);
  const volunteer = filterFilled(data.volunteer);
  const awards = filterFilled(data.awards);
  const hobbies = filterFilled(data.hobbies);
  const references = filterFilled(data.references);
  const objective = data.objective.trim();
  const summary = data.summary.trim();

  const contactRow = (
    <>
      {personal.email && <span>{personal.email}</span>}
      {personal.phone && <span>{personal.phone}</span>}
      {personal.address && <span>{personal.address}</span>}
      {personal.linkedin && <span>{personal.linkedin}</span>}
      {personal.website && <span>{personal.website}</span>}
    </>
  );

  const skillBullets = skills.map((s) =>
    `${s.name || "Skill"}${s.level ? ` — Level ${s.level}/5` : ""}`
  );
  const languageBullets = languages.map((l) =>
    [l.name, l.proficiency].filter(Boolean).join(" — ")
  );
  const hobbyBullets = hobbies.map((h) => h.name || "Hobby");

  const sidebar = (
    <aside className="cv-sidebar">
      <div className="cv-name">{name}</div>
      <div className="cv-title">{personal.title || "Professional Title"}</div>
      <div className="cv-contact">{contactRow}</div>
      {skills.length > 0 && (
        <Section title="Skills">
          <Bullets items={skillBullets} />
        </Section>
      )}
      {languages.length > 0 && (
        <Section title="Languages">
          <Bullets items={languageBullets} />
        </Section>
      )}
    </aside>
  );

  return (
    <div className={`resume-paper template-${settings.template} ${settings.size === "Letter" ? "paper-letter" : ""}`} style={style}>
      <div className="cv-doc-label">Curriculum Vitae</div>
      <div className="cv-wrapper">
        {isSidebar && sidebar}
        <main className="cv-main">
          {!isSidebar && (
            <header className="cv-header">
              <div className="cv-name">{name}</div>
              <div className="cv-title">{personal.title || "Professional Title"}</div>
              <div className="cv-contact">{contactRow}</div>
            </header>
          )}

          {objective && (
            <Section title="Objective">
              <div>{objective}</div>
            </Section>
          )}

          {summary && (
            <Section title="Professional Summary">
              <div>{summary}</div>
            </Section>
          )}

          {experience.length > 0 && (
            <Section title="Experience">
              {experience.map((e, i) => (
                <div className="cv-item" key={i}>
                  <div className="cv-item-header">
                    <span>{[e.title, e.company].filter(Boolean).join(" · ") || "Position"}</span>
                    <span>{[e.startDate, e.endDate].filter(Boolean).join(" – ")}</span>
                  </div>
                  <BulletsFromText text={e.description} />
                </div>
              ))}
            </Section>
          )}

          {education.length > 0 && (
            <Section title="Education">
              {education.map((e, i) => (
                <div className="cv-item" key={i}>
                  <div className="cv-item-header">
                    <span>{e.degree || e.school || "Education"}</span>
                    <span>{e.year}</span>
                  </div>
                  <div className="cv-item-sub">
                    {[e.school, e.location].filter(Boolean).join(" — ")}
                  </div>
                  {e.gpa && <div>GPA: {e.gpa}</div>}
                </div>
              ))}
            </Section>
          )}

          {projects.length > 0 && (
            <Section title="Projects">
              {projects.map((p, i) => (
                <div className="cv-item" key={i}>
                  <div className="cv-item-header">
                    <span>{p.name || "Project"}</span>
                    {p.link && (
                      <span>
                        <a href={p.link} target="_blank" rel="noreferrer">🔗 Link</a>
                      </span>
                    )}
                  </div>
                  <div>{p.description}</div>
                </div>
              ))}
            </Section>
          )}

          {certifications.length > 0 && (
            <Section title="Certifications">
              {certifications.map((c, i) => (
                <div className="cv-item" key={i}>
                  <div className="cv-item-header">
                    <span>{c.name || "Certification"}</span>
                    <span>{c.year}</span>
                  </div>
                  <div className="cv-item-sub">{c.issuer}</div>
                </div>
              ))}
            </Section>
          )}

          {awards.length > 0 && (
            <Section title="Awards">
              {awards.map((a, i) => (
                <div className="cv-item-header" key={i}>
                  <span>{a.title || "Award"}</span>
                  <span>{a.year}</span>
                </div>
              ))}
            </Section>
          )}

          {volunteer.length > 0 && (
            <Section title="Volunteer Work">
              {volunteer.map((v, i) => (
                <div className="cv-item" key={i}>
                  <div className="cv-item-header">
                    <span>{[v.role, v.organization].filter(Boolean).join(" at ") || "Volunteer"}</span>
                  </div>
                  <div>{v.description}</div>
                </div>
              ))}
            </Section>
          )}

          {!isSidebar && skills.length > 0 && (
            <Section title="Skills">
              <Bullets items={skillBullets} />
            </Section>
          )}

          {/* Languages — shown in every template (sidebar templates show it in the sidebar) */}
          {!isSidebar && languages.length > 0 && (
            <Section title="Languages">
              <Bullets items={languageBullets} />
            </Section>
          )}

          {hobbies.length > 0 && (
            <Section title="Hobbies & Interests">
              <Bullets items={hobbyBullets} />
            </Section>
          )}

          {/* References — always the last section on the CV */}
          {references.length > 0 && (
            <Section title="References">
              {references.map((r, i) => (
                <div key={i}>
                  <b>{r.name || "Reference"}</b>
                  {r.contact ? ` — ${r.contact}` : ""}
                </div>
              ))}
            </Section>
          )}
        </main>
      </div>
    </div>
  );
}

export function PreviewPane({
  data, zoom, setZoom, onPrint, onClose,
}: {
  data: ResumeData;
  zoom: number;
  setZoom: (z: number) => void;
  onPrint: () => void;
  onClose?: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const fit = () => {
      const w = el.clientWidth - 48;
      if (w > 60) setZoom(Math.min(1, Math.round((w / PAPER_W[data.settings.size]) * 100) / 100));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [data.settings.size, setZoom]);

  const pw = PAPER_W[data.settings.size];
  const ph = PAPER_H[data.settings.size];
  const pct = Math.round(zoom * 100);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="preview-toolbar no-print glass flex items-center justify-between gap-2 border-b border-[var(--border)] px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
          <span className="icon-btn active" style={{ width: 26, height: 26, fontSize: 13 }}>
            <IconEye />
          </span>
          <span className="hidden sm:inline">Live Preview</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="icon-btn" title="Zoom out" onClick={() => setZoom(Math.max(0.35, zoom - 0.1))}>
            <IconZoomOut />
          </button>
          <button
            className="w-12 rounded-lg py-1 text-center text-xs font-bold text-[var(--text)] transition hover:bg-[var(--surface-2)]"
            title="Reset zoom"
            onClick={() => setZoom(1)}
          >
            {pct}%
          </button>
          <button className="icon-btn" title="Zoom in" onClick={() => setZoom(Math.min(1.8, zoom + 0.1))}>
            <IconZoomIn />
          </button>
          <button className="icon-btn" title="Fit to screen" onClick={() => {
            const el = scrollRef.current;
            if (el) setZoom(Math.min(1, Math.round(((el.clientWidth - 48) / pw) * 100) / 100));
          }}>
            <IconMaximize />
          </button>
          <button className="icon-btn" title="Download PDF / Print" onClick={onPrint}>
            <IconPrinter />
          </button>
          {onClose && (
            <button className="icon-btn" title="Close preview" onClick={onClose}>
              <IconX />
            </button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="preview-scroll min-h-0 flex-1 overflow-auto bg-[#cbd5e1] p-4 dark:bg-[#0f172a] sm:p-6">
        <div
          className="paper-scale-wrap mx-auto"
          style={{ width: pw * zoom, height: ph * zoom }}
        >
          <div className="paper-scale" style={{ transform: `scale(${zoom})`, transformOrigin: "top center", width: pw }}>
            <ResumePaper data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
