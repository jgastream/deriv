import { useEffect, useMemo, useRef, useState } from "react";
import type { ListSection, ResumeData, Settings } from "./types";
import { STEPS, STORAGE_KEY, THEME_KEY, emptyItem, freshData, loadData, normalizeData } from "./data";
import { PreviewPane } from "./components/Preview";
import { StepRenderer } from "./components/Steps";
import type { EditorApi } from "./components/Steps";
import { TutorialModal } from "./components/TutorialModal";
import { DonateModal } from "./components/DonateModal";
import {
  IconCheck, IconChevronLeft, IconChevronRight, IconEye, IconHeart, IconMenu,
  IconMoon, IconPlay, IconSun, IconX,
} from "./components/ui";

function computeATS(d: ResumeData): number {
  let score = 0;
  if (d.personal.firstName && d.personal.email) score += 10;
  if (d.objective.length > 30) score += 5;
  if (d.summary.length > 50) score += 15;
  if (d.education.length > 0) score += 20;
  if (d.experience.length > 0) {
    score += 30;
    if (d.experience.some((e) => e.description.length > 100)) score += 10;
  }
  if (d.skills.length > 4) score += 15;
  return Math.min(100, score);
}

const fullName = (d: ResumeData) => `${d.personal.firstName} ${d.personal.lastName}`.trim();

export default function App() {
  const [data, setData] = useState<ResumeData>(loadData);
  const [stepIndex, setStepIndex] = useState(0);
  const [zoom, setZoom] = useState(0.65);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const promptedRef = useRef(false);

  /* theme + accent */
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", data.settings.color);
  }, [data.settings.color]);

  /* autosave */
  useEffect(() => {
    const t = window.setTimeout(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(data)), 400);
    return () => window.clearTimeout(t);
  }, [data]);

  /* notice auto-clear */
  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(t);
  }, [notice]);

  /* ask for an optional donation once the CV is finished */
  useEffect(() => {
    if (stepIndex === STEPS.length - 1 && !promptedRef.current) {
      promptedRef.current = true;
      const t = window.setTimeout(() => setDonateOpen(true), 1000);
      return () => window.clearTimeout(t);
    }
  }, [stepIndex]);

  /* ----- data mutations ----- */
  const setScalar: EditorApi["setScalar"] = (section, field, value) => {
    setData((prev) => {
      if (section === "level") return { ...prev, level: value };
      if (section === "objective") return { ...prev, objective: value };
      if (section === "summary") return { ...prev, summary: value };
      if (section === "personal") return { ...prev, personal: { ...prev.personal, [field]: value } };
      return { ...prev, settings: { ...prev.settings, [field]: value as keyof Settings } };
    });
  };
  const setItemField: EditorApi["setItemField"] = (section, index, field, value) => {
    setData((prev) => {
      const items = prev[section] as unknown as Record<string, string>[];
      const next = items.map((it, i) => (i === index ? { ...it, [field]: value } : it));
      return { ...prev, [section]: next };
    });
  };
  const addItem = (section: ListSection) =>
    setData((prev) => ({ ...prev, [section]: [...(prev[section] as unknown as Record<string, string>[]), emptyItem(section)] }));
  const removeItem = (section: ListSection, index: number) =>
    setData((prev) => ({ ...prev, [section]: (prev[section] as unknown as Record<string, string>[]).filter((_, i) => i !== index) }));

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, index));
    setStepIndex(clamped);
    contentRef.current?.scrollTo({ top: 0 });
    setSidebarOpen(false);
  };

  /* ----- export / import / print ----- */
  const handlePrint = () => {
    const prev = document.title;
    document.title = `${fullName(data) || "My"} — Curriculum Vitae`;
    window.setTimeout(() => window.print(), 100);
    window.setTimeout(() => { document.title = prev; }, 4000);
  };
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aura-cv-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };
  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        setData(normalizeData(JSON.parse(String(reader.result))));
        setNotice("✅ Import successful — your data has been restored.");
      } catch {
        setNotice("❌ Invalid JSON file — import failed.");
      }
    };
    reader.readAsText(file);
  };
  const handleReset = () => {
    if (window.confirm("Are you sure? This will delete ALL your CV data.")) {
      localStorage.removeItem(STORAGE_KEY);
      setData(freshData());
      goTo(0);
    }
  };

  const api: EditorApi = {
    data, setScalar, setItemField, addItem, removeItem, goTo,
    openTutorial: () => setTutorialOpen(true),
    openDonate: () => setDonateOpen(true),
    onPrint: handlePrint, onExport: handleExport, onImport: handleImport, onReset: handleReset,
    notice,
  };

  const ats = useMemo(() => computeATS(data), [data]);
  const atsColor = ats < 50 ? "#ef4444" : ats < 80 ? "#f59e0b" : "#10b981";
  const progress = (stepIndex / (STEPS.length - 1)) * 100;
  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  const sidebarBody = (
    <>
      <div className="flex items-center gap-2.5 px-5 pb-5 pt-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-white shadow-md">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
          </svg>
        </span>
        <div>
          <div className="text-lg font-black tracking-tight text-[var(--accent)]">Aura CV</div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--muted)]">Resume Builder</div>
        </div>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
        {STEPS.map((s, i) => {
          const active = i === stepIndex;
          const done = i < stepIndex;
          return (
            <button key={s.id} className={`nav-item ${active ? "active" : done ? "done" : ""}`} onClick={() => goTo(i)}>
              <span className="nav-dot">{done ? <IconCheck style={{ fontSize: 11 }} /> : i + 1}</span>
              <span className="truncate">{s.title}</span>
              {active && <IconChevronRight className="ml-auto shrink-0" style={{ fontSize: 13 }} />}
            </button>
          );
        })}
      </nav>
      <div className="space-y-2 border-t border-[var(--border)] p-4">
        <button className="btn btn-secondary w-full" onClick={() => { setTutorialOpen(true); setSidebarOpen(false); }}>
          <IconPlay /> Watch Tutorial
        </button>
        <button
          className="btn w-full !bg-gradient-to-r !from-amber-500 !to-rose-500 !text-white shadow-md hover:!opacity-90"
          onClick={() => { setDonateOpen(true); setSidebarOpen(false); }}
        >
          <IconHeart /> Donate a Coffee ☕
        </button>
      </div>
    </>
  );

  return (
    <div className="app-shell flex h-dvh overflow-hidden" style={{ background: "var(--bg)", color: "var(--text)" }}>
      {/* ======= Sidebar (desktop) ======= */}
      <aside className="sidebar-pane no-print hidden w-72 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--glass)] backdrop-blur-xl lg:flex">
        {sidebarBody}
      </aside>

      {/* ======= Sidebar (mobile drawer) ======= */}
      {sidebarOpen && (
        <>
          <div className="drawer-backdrop no-print fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)} />
          <aside className="drawer no-print fixed inset-y-0 left-0 z-[61] flex w-72 flex-col border-r border-[var(--border)] bg-[var(--surface)] shadow-2xl lg:hidden">
            <button className="icon-btn absolute right-3 top-3" onClick={() => setSidebarOpen(false)}><IconX /></button>
            {sidebarBody}
          </aside>
        </>
      )}

      {/* ======= Editor ======= */}
      <main className="editor-pane flex min-w-0 flex-1 flex-col">
        <header className="topbar no-print glass sticky top-0 z-30 border-b border-[var(--border)]">
          <div className="flex h-16 items-center gap-3 px-3 sm:px-5">
            <button className="icon-btn lg:hidden" onClick={() => setSidebarOpen(true)} title="Menu">
              <IconMenu />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <span className="truncate text-xs font-bold text-[var(--muted)]">
                  Step {stepIndex + 1} of {STEPS.length} · {step.title}
                </span>
                <span className="text-xs font-bold text-[var(--accent)]">{Math.round(progress)}%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: "var(--accent)" }} />
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <div className="score-ring" title="ATS Score" style={{ background: `conic-gradient(${atsColor} ${ats}%, var(--border) 0)` }}>
                <span>{ats}</span>
              </div>
              <button className="icon-btn" onClick={() => setTutorialOpen(true)} title="Watch tutorial video">
                <IconPlay />
              </button>
              <button
                className="icon-btn !text-rose-500 hover:!text-rose-600"
                onClick={() => setDonateOpen(true)}
                title="Donate — say thank you"
              >
                <IconHeart />
              </button>
              <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="Toggle theme">
                {theme === "dark" ? <IconSun /> : <IconMoon />}
              </button>
              <button className="icon-btn lg:hidden" onClick={() => setPreviewOpen(true)} title="Preview CV">
                <IconEye />
              </button>
            </div>
          </div>
        </header>

        <div ref={contentRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto w-full max-w-2xl pb-10">
            <StepRenderer id={step.id} api={api} />
          </div>
        </div>

        {/* ======= Bottom navigation ======= */}
        <nav className="bottom-nav no-print glass sticky bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[var(--border)] px-4 py-3 sm:px-6">
          <button
            className="btn btn-secondary"
            onClick={() => goTo(stepIndex - 1)}
            style={{ visibility: stepIndex === 0 ? "hidden" : "visible" }}
          >
            <IconChevronLeft /> Back
          </button>
          {!isLast ? (
            <button className="btn btn-primary" onClick={() => goTo(stepIndex + 1)}>
              Next Step <IconChevronRight />
            </button>
          ) : (
            <span className="flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
              <IconCheck /> CV Complete
            </span>
          )}
        </nav>
      </main>

      {/* ======= Preview pane (desktop) ======= */}
      <aside className="preview-pane no-print hidden min-w-0 lg:block" style={{ width: "min(50%, 900px)" }}>
        <PreviewPane data={data} zoom={zoom} setZoom={setZoom} onPrint={handlePrint} />
      </aside>

      {/* ======= Preview overlay (mobile) ======= */}
      {previewOpen && (
        <div className="mobile-preview no-print fixed inset-0 z-[70] lg:hidden">
          <PreviewPane data={data} zoom={zoom} setZoom={setZoom} onPrint={handlePrint} onClose={() => setPreviewOpen(false)} />
        </div>
      )}

      <TutorialModal open={tutorialOpen} onClose={() => setTutorialOpen(false)} onStart={() => goTo(1)} />
      <DonateModal open={donateOpen} onClose={() => setDonateOpen(false)} />
    </div>
  );
}
