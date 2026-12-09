"use client";

import { useEffect, useState, type ReactNode } from "react";

export type LegalTopic = {
  id: string;
  label: string;
};

type LegalDocumentLayoutProps = {
  title: string;
  entity: string;
  effectiveDate: string;
  dateLabel?: string;
  grievanceEmail: string;
  topics: LegalTopic[];
  children: ReactNode;
};

/**
 * Shared two-column legal document layout with a sticky left table of contents
 * and scroll-synced active section highlighting.
 */
export function LegalDocumentLayout({
  title,
  entity,
  effectiveDate,
  dateLabel = "Effective Date",
  grievanceEmail,
  topics,
  children,
}: LegalDocumentLayoutProps) {
  const [activeId, setActiveId] = useState<string>(topics[0]?.id ?? "");

  useEffect(() => {
    const elements = topics
      .map((t) => document.getElementById(t.id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-120px 0px -65% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [topics]);

  const handleTopicClick = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen bg-white pt-20">
      {/* Top Header Banner */}
      <div className="border-b border-brand-border bg-brand-surface-warm/60">
        <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-12">
          <div className="mb-3 h-1 w-8 rounded-full bg-brand-primary" />
          <h1 className="text-2xl font-extrabold tracking-tight text-brand-text sm:text-3xl lg:text-4xl">
            {title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-brand-text-muted">
            <span>
              <strong className="font-semibold text-brand-text">Entity:</strong>{" "}
              {entity}
            </span>
            <span>
              <strong className="font-semibold text-brand-text">
                {dateLabel}:
              </strong>{" "}
              {effectiveDate}
            </span>
            <span>
              <strong className="font-semibold text-brand-text">
                Grievance Email:
              </strong>{" "}
              <a
                href={`mailto:${grievanceEmail}`}
                className="text-brand-primary underline-offset-4 hover:underline"
              >
                {grievanceEmail}
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Two-Column Body: Left Sticky TOC + Right Content */}
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
          {/* Left Sticky Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:w-72 lg:shrink-0">
            <div className="rounded-2xl border border-brand-border bg-brand-surface-warm/40 p-3 lg:border-0 lg:bg-transparent lg:p-0">
              <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-brand-text-muted lg:hidden">
                Jump to Section
              </p>
              <nav
                aria-label={`${title} sections`}
                className="max-h-60 space-y-0.5 overflow-y-auto pr-2 lg:max-h-[calc(100vh-8rem)]"
              >
                {topics.map((topic) => {
                  const isActive = activeId === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleTopicClick(topic.id)}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-[13.5px] transition-colors ${
                        isActive
                          ? "bg-brand-primary/10 font-semibold text-brand-primary"
                          : "text-brand-text-muted hover:bg-brand-surface-warm hover:text-brand-text"
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Content Column */}
          <div className="min-w-0 flex-1 space-y-10 text-[15px] leading-relaxed text-brand-text-muted">
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
