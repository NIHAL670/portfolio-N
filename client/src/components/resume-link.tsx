import { site } from "@/content/site";
import { ArrowUpRight, Lock } from "./icons";

const variants = {
  header: {
    base: "flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm text-muted",
    open: "transition-colors hover:text-fg",
    icon: 13,
    label: "Resume",
    lockedLabel: "Resume",
  },
  hero: {
    base: "inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-5 py-3 text-sm font-medium",
    open: "transition-colors hover:border-subtle",
    icon: 14,
    label: "View resume",
    lockedLabel: "Resume locked",
  },
};

/** Links to the resume, or shows a disabled, locked button when `site.resumeUrl` is null. */
export function ResumeLink({ variant }: { variant: keyof typeof variants }) {
  const v = variants[variant];

  if (!site.resumeUrl) {
    return (
      <button
        type="button"
        disabled
        aria-label="Resume locked"
        title="Resume is locked"
        className={`${v.base} cursor-not-allowed opacity-60`}
      >
        {v.lockedLabel}
        <Lock width={v.icon} height={v.icon} className="text-muted" />
      </button>
    );
  }

  return (
    <a href={site.resumeUrl} target="_blank" rel="noreferrer" className={`${v.base} ${v.open}`}>
      {v.label}
      <ArrowUpRight width={v.icon} height={v.icon} className="text-muted" />
    </a>
  );
}
