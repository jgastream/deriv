import { TUTORIAL_VIDEO_ID } from "../data";
import { IconCheck, IconPlay, IconX } from "./ui";

const TUTORIAL_STEPS = [
  "Watch the overview, then click Start Building on the welcome screen.",
  "Pick your career level, then fill in personal details & summary.",
  "Add education, experience, skills and more — one entry at a time.",
  "Choose a template, customize colors & fonts, watch the live preview.",
  "Click Download PDF / Print to save your finished Curriculum Vitae.",
];

export function TutorialModal({
  open, onClose, onStart,
}: {
  open: boolean;
  onClose: () => void;
  onStart: () => void;
}) {
  if (!open) return null;
  return (
    <div className="no-print fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />
      <div className="pop-in relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#141e33]">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
              <IconPlay style={{ fontSize: 18 }} />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">How to create your CV on Aura</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">3-minute step-by-step tutorial video</p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} title="Close">
            <IconX />
          </button>
        </div>

        <div className="overflow-y-auto p-5">
          <div className="overflow-hidden rounded-xl bg-black shadow-lg">
            <iframe
              className="aspect-video w-full"
              src={`https://www.youtube-nocookie.com/embed/${TUTORIAL_VIDEO_ID}?rel=0&modestbranding=1`}
              title="How to write a CV — tutorial video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <div className="mt-5">
            <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">Quick recap — building your CV here:</h3>
            <ol className="space-y-2.5">
              {TUTORIAL_STEPS.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950">
                    <IconCheck style={{ fontSize: 11 }} />
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-700 dark:bg-slate-900/40">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={() => { onClose(); onStart(); }}>
            Got it — Start Building <IconPlay style={{ fontSize: 14 }} />
          </button>
        </div>
      </div>
    </div>
  );
}
