import type { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          {eyebrow ? <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-blue-400">{eyebrow}</p> : null}
          <h2 className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-2xl font-extrabold tracking-tighter text-transparent md:text-4xl">{title}</h2>
        </div>
        {description ? <p className="max-w-2xl text-sm leading-6 text-zinc-400 md:text-base">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
