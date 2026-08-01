import { useRef, useState } from "react";
import type { ResumeData, ListSection, Settings } from "../types";
import {
  ACTION_VERBS, CAREER_LEVELS, PERSONAL_SCHEMA, SCHEMAS, STEPS, TEMPLATES,
  itemLabel, SIDEBAR_TEMPLATES,
} from "../data";
import type { FieldSchema } from "../data";
import {
  IconCheck, IconChevronRight, IconDownload, IconEye, IconFileText, IconGift,
  IconHeart, IconPlay, IconPlus, IconPrinter, IconRefresh, IconSparkles, IconTrash,
  IconUpload, IconCoffee,
} from "./ui";

export interface EditorApi {
  data: ResumeData;
  setScalar: (section: "personal" | "settings" | "summary" | "objective" | "level", field: string, value: string) => void;
  setItemField: (section: ListSection, index: number, field: string, value: string) => void;
  addItem: (section: ListSection) => void;
  removeItem: (section: ListSection, index: number) => void;
  goTo: (index: number) => void;
  openTutorial: () => void;
  openDonate: () => void;
  onPrint: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
  onReset: () => void;
  notice: string | null;
}

/* ---------- shared form fields ---------- */
function Fields({
  schema, values, onChange,
}: {
  schema: FieldSchema[];
  values: Record<string, string>;
  onChange: (field: string, value: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {schema.map((f) => (
        <div key={f.id} className={f.half ? "" : "sm:col-span-2"}>
          <label className="label">{f.label}</label>
          {f.type === "textarea" ? (
            <textarea
              className="field"
              value={values[f.id] ?? ""}
              onChange={(e) => onChange(f.id, e.target.value)}
              placeholder={`Enter ${f.label.toLowerCase()}`}
              rows={5}
            />
          ) : (
            <input
              type={f.type}
              className="field"
              value={values[f.id] ?? ""}
              onChange={(e) => onChange(f.id, e.target.value)}
              placeholder={`Enter ${f.label.toLowerCase()}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function StepHeading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">{sub}</p>
    </div>
  );
}

/* ---------- 1. Welcome ---------- */
function WelcomeStep({ api }: { api: EditorApi }) {
  return (
    <div className="fade-up text-center">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-[var(--accent)] text-4xl text-white shadow-[var(--shadow-lg)]">
        <IconFileText style={{ fontSize: 34 }} />
      </div>
      <h1 className="bg-gradient-to-r from-[var(--text)] via-[var(--accent)] to-[var(--accent)] bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl">
        Build Your Future
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base text-[var(--muted)] sm:text-lg">
        Create a professional, ATS-optimized <b>Curriculum Vitae</b> in minutes — free templates,
        live preview and one-click PDF download. No sign-up needed.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button className="btn btn-primary btn-lg" onClick={() => api.goTo(1)}>
          Start Building Now <IconChevronRight />
        </button>
        <button className="btn btn-secondary btn-lg" onClick={api.openTutorial}>
          <IconPlay /> Watch Tutorial Video
        </button>
      </div>

      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { icon: <IconSparkles />, t: "Smart Prompts", d: "Guided steps with power verbs & ATS tips at every stage." },
          { icon: <IconEye />, t: "Live Preview", d: "See your CV update in real time, exactly as it will print." },
          { icon: <IconPrinter />, t: "PDF in 1 Click", d: "Download a print-ready, perfectly formatted PDF free." },
        ].map((f) => (
          <div key={f.t} className="card p-5 text-left transition hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-lg text-[var(--accent)]">
              {f.icon}
            </div>
            <h3 className="font-bold">{f.t}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{f.d}</p>
          </div>
        ))}
      </div>

      <button
        onClick={api.openDonate}
        className="mx-auto mt-10 flex items-center gap-2 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]"
      >
        <IconHeart className="text-rose-500" /> Made with love — support the creator with a coffee
      </button>
    </div>
  );
}

/* ---------- 2. Career level ---------- */
function LevelStep({ api }: { api: EditorApi }) {
  return (
    <div className="fade-up">
      <StepHeading title="What best describes you?" sub="Pick your career stage — we'll tailor the CV structure and wording suggestions." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {CAREER_LEVELS.map((l) => {
          const active = api.data.level === l.name;
          return (
            <button
              key={l.name}
              onClick={() => { api.setScalar("level", "", l.name); api.goTo(2); }}
              className={`card group p-4 text-left transition hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] ${active ? "ring-2 ring-[var(--accent)]" : ""}`}
            >
              <div className="text-2xl">{l.emoji}</div>
              <div className="mt-2 text-sm font-bold leading-tight">{l.name}</div>
              {active && <div className="mt-1 text-xs font-semibold text-[var(--accent)]">Selected ✓</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 3. Personal ---------- */
function PersonalStep({ api }: { api: EditorApi }) {
  const values = api.data.personal as unknown as Record<string, string>;
  return (
    <div className="fade-up">
      <StepHeading title="Personal Details" sub="Your name and contact information — this appears at the top of your CV." />
      <div className="card p-5 sm:p-6">
        <Fields
          schema={PERSONAL_SCHEMA}
          values={values}
          onChange={(f, v) => api.setScalar("personal", f, v)}
        />
      </div>
    </div>
  );
}

/* ---------- 4. Objective ---------- */
const OBJECTIVE_STARTERS = [
  "Seeking a challenging position in",
  "To leverage my experience in",
  "Detail-oriented professional aiming to",
  "Aspiring graduate passionate about",
  "Results-driven specialist looking to",
];

function ObjectiveStep({ api }: { api: EditorApi }) {
  const taRef = useRef<HTMLTextAreaElement>(null);
  const objective = api.data.objective;
  const insertAtCursor = (text: string) => {
    const ta = taRef.current;
    const start = ta?.selectionStart ?? objective.length;
    const end = ta?.selectionEnd ?? objective.length;
    const before = objective.slice(0, start);
    const after = objective.slice(end);
    const padBefore = before && !before.endsWith(" ") && !before.endsWith("\n") ? " " : "";
    const padAfter = after && !after.startsWith(" ") && !after.startsWith("\n") ? " " : "";
    api.setScalar("objective", "", before + padBefore + text + padAfter + after);
    requestAnimationFrame(() => {
      ta?.focus();
      const pos = start + padBefore.length + text.length;
      ta?.setSelectionRange(pos, pos);
    });
  };
  return (
    <div className="fade-up">
      <StepHeading title="Objective" sub="A short, punchy statement of your career goal and what you bring — 2–3 lines max." />
      <div className="mb-5 rounded-xl border border-[var(--border)] bg-gradient-to-br from-[var(--accent-soft)] to-[var(--surface)] p-4">
        <div className="mb-2 flex items-center gap-2 font-bold text-[var(--accent)]">
          <IconSparkles /> Starter Phrases
        </div>
        <p className="mb-3 text-xs text-[var(--muted)]">
          Tap a starter phrase to insert it where your cursor is:
        </p>
        <div className="flex flex-wrap gap-2">
          {OBJECTIVE_STARTERS.map((s) => (
            <button key={s} className="chip" onClick={() => insertAtCursor(s)}>{s}</button>
          ))}
        </div>
      </div>
      <div className="card p-5 sm:p-6">
        <textarea
          ref={taRef}
          className="field"
          rows={4}
          value={objective}
          onChange={(e) => api.setScalar("objective", "", e.target.value)}
          placeholder="e.g. Seeking a challenging software engineering position where I can apply my expertise in web development and machine learning to build products that solve real problems…"
        />
        <div className="mt-2 text-right text-xs text-[var(--muted)]">{objective.length} characters</div>
      </div>
    </div>
  );
}

/* ---------- 5. Summary ---------- */
function SummaryStep({ api }: { api: EditorApi }) {
  const taRef = useRef<HTMLTextAreaElement>(null);
  const summary = api.data.summary;
  const insertVerb = (verb: string) => {
    const ta = taRef.current;
    const start = ta?.selectionStart ?? summary.length;
    const end = ta?.selectionEnd ?? summary.length;
    const before = summary.slice(0, start);
    const after = summary.slice(end);
    const padBefore = before && !before.endsWith(" ") && !before.endsWith("\n") ? " " : "";
    const padAfter = after && !after.startsWith(" ") && !after.startsWith("\n") ? " " : "";
    api.setScalar("summary", "", before + padBefore + verb + padAfter + after);
    requestAnimationFrame(() => {
      ta?.focus();
      const pos = start + padBefore.length + verb.length;
      ta?.setSelectionRange(pos, pos);
    });
  };
  return (
    <div className="fade-up">
      <StepHeading title="Professional Summary" sub="2–4 punchy sentences that make recruiters want to keep reading." />
      <div className="mb-5 rounded-xl border border-[var(--border)] bg-gradient-to-br from-[var(--accent-soft)] to-[var(--surface)] p-4">
        <div className="mb-2 flex items-center gap-2 font-bold text-[var(--accent)]">
          <IconSparkles /> AI Assistant
        </div>
        <p className="mb-3 text-xs text-[var(--muted)]">
          Tap a power verb to insert it where your cursor is:
        </p>
        <div className="flex flex-wrap gap-2">
          {ACTION_VERBS.map((v) => (
            <button key={v} className="chip" onClick={() => insertVerb(v)}>{v}</button>
          ))}
        </div>
      </div>
      <div className="card p-5 sm:p-6">
        <textarea
          ref={taRef}
          className="field"
          rows={7}
          value={summary}
          onChange={(e) => api.setScalar("summary", "", e.target.value)}
          placeholder="e.g. Results-driven software engineer with 5+ years of experience building scalable web applications. Passionate about clean code, mentoring junior developers and shipping products users love…"
        />
        <div className="mt-2 text-right text-xs text-[var(--muted)]">{summary.length} characters</div>
      </div>
    </div>
  );
}

/* ---------- List steps (education, experience, ...) ---------- */
function ListStep({ id, api }: { id: ListSection; api: EditorApi }) {
  const meta = STEPS.find((s) => s.id === id)!;
  const items = api.data[id] as unknown as Record<string, string>[];
  const hint: Record<string, string> = {
    education: "Add your schools, universities and qualifications — newest first.",
    experience: "Add your jobs and internships. Use one achievement per line with numbers where possible.",
    skills: "Add your hard & soft skills with a level from 1 to 5.",
    projects: "Show off side projects, GitHub repos or client work.",
    certifications: "Add certificates, courses and licenses.",
    languages: "Which languages do you speak, and how well?",
    volunteer: "Volunteering shows character — recruiters love it.",
    awards: "Prizes, honors and recognitions you've earned.",
    hobbies: "Add your hobbies & interests — they make your CV human and spark great conversations in interviews.",
    references: "People who can vouch for you (or write 'Available on request').",
  };
  return (
    <div className="fade-up">
      <StepHeading title={meta.title} sub={hint[id]} />
      {items.length === 0 && (
        <div className="card mb-5 border-dashed p-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-xl text-[var(--accent)]">
            <IconPlus />
          </div>
          <p className="text-sm font-semibold">No {meta.title.toLowerCase()} added yet</p>
          <p className="mt-1 text-xs text-[var(--muted)]">Click the button below to add your first entry.</p>
        </div>
      )}
      <div className="flex flex-col gap-4">
        {items.map((item, idx) => (
          <div key={idx} className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                  {idx + 1}
                </span>
                <h4 className="truncate text-sm font-bold">{itemLabel(id, item)}</h4>
              </div>
              <button
                className="icon-btn text-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                title={`Remove ${itemLabel(id, item)}`}
                onClick={() => api.removeItem(id, idx)}
              >
                <IconTrash />
              </button>
            </div>
            <Fields
              schema={SCHEMAS[id]}
              values={item}
              onChange={(f, v) => api.setItemField(id, idx, f, v)}
            />
          </div>
        ))}
      </div>
      <button className="btn btn-secondary mt-5 w-full sm:w-auto" onClick={() => api.addItem(id)}>
        <IconPlus /> Add {meta.title}
      </button>
    </div>
  );
}

/* ---------- Templates ---------- */
function TemplateThumb({ color, sidebar }: { color: string; sidebar: boolean }) {
  return (
    <div className="pointer-events-none h-24 w-full overflow-hidden rounded-md border border-slate-200 bg-white">
      {sidebar ? (
        <div className="flex h-full">
          <div className="w-1/4" style={{ background: color }} />
          <div className="flex-1 space-y-1.5 p-2">
            <div className="h-1.5 w-2/3 rounded bg-slate-800" />
            <div className="h-1 w-1/2 rounded bg-slate-300" />
            <div className="h-1 w-full rounded bg-slate-200" />
            <div className="h-1 w-5/6 rounded bg-slate-200" />
          </div>
        </div>
      ) : (
        <div>
          <div className="h-2" style={{ background: color }} />
          <div className="space-y-1.5 p-2">
            <div className="mx-auto h-1.5 w-1/2 rounded bg-slate-800" />
            <div className="mx-auto h-1 w-1/3 rounded bg-slate-300" />
            <div className="h-1 w-full rounded bg-slate-200" />
            <div className="h-1 w-5/6 rounded bg-slate-200" />
          </div>
        </div>
      )}
    </div>
  );
}

function TemplatesStep({ api }: { api: EditorApi }) {
  return (
    <div className="fade-up">
      <StepHeading title="Choose a Template" sub="13 professionally designed layouts — switch anytime, your content is preserved." />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {TEMPLATES.map((t) => {
          const tid = t.toLowerCase();
          const active = api.data.settings.template === tid;
          return (
            <button
              key={t}
              onClick={() => api.setScalar("settings", "template", tid)}
              className={`card group overflow-hidden p-3 text-center transition hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] ${active ? "ring-2 ring-[var(--accent)]" : ""}`}
            >
              <TemplateThumb color={api.data.settings.color} sidebar={SIDEBAR_TEMPLATES.includes(tid)} />
              <div className="mt-2 flex items-center justify-center gap-1.5 text-sm font-bold">
                {active && <IconCheck className="text-[var(--accent)]" />} {t}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Customize ---------- */
function CustomizeStep({ api }: { api: EditorApi }) {
  const s: Settings = api.data.settings;
  return (
    <div className="fade-up">
      <StepHeading title="Customize the Look" sub="Make the CV feel like you — colors, fonts and paper size." />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card p-5">
          <label className="label">Accent Color</label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              className="field"
              style={{ width: 64 }}
              value={s.color}
              onChange={(e) => api.setScalar("settings", "color", e.target.value)}
            />
            <div className="flex-1">
              <input
                className="field font-mono"
                value={s.color}
                onChange={(e) => api.setScalar("settings", "color", e.target.value)}
              />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {["#2563eb", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#db2777", "#7c3aed", "#0f766e"].map((c) => (
              <button
                key={c}
                className="h-8 w-8 rounded-full transition hover:scale-110"
                style={{ background: c, outline: s.color === c ? "2px solid var(--text)" : "none" }}
                onClick={() => api.setScalar("settings", "color", c)}
                title={c}
              />
            ))}
          </div>
        </div>
        <div className="card p-5">
          <label className="label">Font Family</label>
          <select className="field" value={s.font} onChange={(e) => api.setScalar("settings", "font", e.target.value)}>
            <option value="sans">Modern Sans</option>
            <option value="serif">Classic Serif</option>
            <option value="mono">Monospace</option>
          </select>
          <div
            className="mt-3 rounded-lg border border-dashed border-[var(--border)] p-3 text-lg"
            style={{ fontFamily: s.font === "serif" ? "Georgia, serif" : s.font === "mono" ? "ui-monospace, monospace" : "system-ui, sans-serif" }}
          >
            Aa — The quick brown fox
          </div>
          <label className="label mt-4">Paper Size</label>
          <div className="flex gap-2">
            {(["A4", "Letter"] as const).map((sz) => (
              <button
                key={sz}
                className={`chip ${s.size === sz ? "!bg-[var(--accent)] !text-white !border-[var(--accent)]" : ""}`}
                onClick={() => api.setScalar("settings", "size", sz)}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Download / Finish ---------- */
function DonationAsk({ onDonate }: { onDonate: () => void }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-6 text-center dark:border-amber-800/50 dark:from-amber-950/40 dark:via-orange-950/30 dark:to-rose-950/40">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-300/20 blur-2xl" />
      <div className="pulse-soft mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-rose-500 text-3xl text-white shadow-lg">
        <IconCoffee />
      </div>
      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Enjoyed your new CV? ☕</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Aura CV is <b>100% free, forever</b> — no paywalls, no watermarks. If it made you smile, a
        small donation of <b>any amount</b> is a beautiful way to say <b>thank you</b>. Payments are
        processed securely by <b>PayChangu</b>. It's completely optional. 💙
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button className="btn !bg-gradient-to-r !from-amber-500 !to-rose-500 !text-white shadow-lg hover:!opacity-90" onClick={onDonate}>
          <IconHeart /> Donate via PayChangu — Say Thanks
        </button>
        <button className="btn btn-secondary" onClick={() => setDismissed(true)}>
          No thanks, just my CV
        </button>
      </div>
      <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
        Suggested: $2–$5 · Your support keeps this tool free for everyone
      </p>
    </div>
  );
}

function DownloadStep({ api }: { api: EditorApi }) {
  const d = api.data;
  const filled = [
    d.personal.firstName, d.objective, d.summary, d.education.length, d.experience.length,
    d.skills.length, d.projects.length, d.hobbies.length,
  ].filter((v) => (typeof v === "number" ? v > 0 : v)).length;
  const pct = Math.min(100, Math.round((filled / 8) * 100));
  return (
    <div className="fade-up">
      <div className="card p-6 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60">
          <IconCheck style={{ fontSize: 40 }} />
        </div>
        <h2 className="text-2xl font-extrabold sm:text-3xl">Your CV is Ready! 🎉</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted)]">
          You've completed all {STEPS.length} steps. Your progress is saved automatically.
          Review the live preview, then download your PDF — it's free.
        </p>
        <div className="mx-auto mt-4 h-2 w-full max-w-xs overflow-hidden rounded-full bg-[var(--border)]">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">CV completeness: {pct}%</div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button className="btn btn-primary btn-lg" onClick={api.onPrint}>
            <IconDownload /> Download PDF / Print
          </button>
          <button className="btn btn-secondary" onClick={api.onExport} title="Backup your data as JSON">
            <IconUpload /> Export JSON
          </button>
          <label className="btn btn-secondary cursor-pointer" title="Restore from a JSON backup">
            <IconDownload /> Import JSON
            <input
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) api.onImport(f);
                e.target.value = "";
              }}
            />
          </label>
          <button className="btn btn-danger" onClick={api.onReset}>
            <IconRefresh /> Reset Builder
          </button>
        </div>
        {api.notice && (
          <div className="mx-auto mt-4 w-fit rounded-lg bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent)]">
            {api.notice}
          </div>
        )}
      </div>

      <div className="mt-6">
        <DonationAsk onDonate={api.openDonate} />
      </div>

      <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-3 flex items-center gap-2 font-bold">
          <IconGift className="text-[var(--accent)]" /> Didn't watch the tutorial yet?
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="btn btn-secondary" onClick={api.openTutorial}>
            <IconPlay /> Watch "How to create your CV" video
          </button>
          <span className="text-xs text-[var(--muted)]">3-minute step-by-step guide.</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- dispatcher ---------- */
export function StepRenderer({ id, api }: { id: string; api: EditorApi }) {
  const common = { api };
  switch (id) {
    case "welcome": return <WelcomeStep {...common} />;
    case "level": return <LevelStep {...common} />;
    case "personal": return <PersonalStep {...common} />;
    case "objective": return <ObjectiveStep {...common} />;
    case "summary": return <SummaryStep {...common} />;
    case "education":
    case "experience":
    case "skills":
    case "projects":
    case "certifications":
    case "languages":
    case "volunteer":
    case "awards":
    case "hobbies":
    case "references":
      return <ListStep id={id} {...common} />;
    case "templates": return <TemplatesStep {...common} />;
    case "customize": return <CustomizeStep {...common} />;
    case "download": return <DownloadStep {...common} />;
    default: return <WelcomeStep {...common} />;
  }
}


