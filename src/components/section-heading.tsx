type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <div className={`${alignment} animate-enter`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-balance font-[family:var(--font-heading)] text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-pretty text-base leading-8 text-slate-600 md:text-lg">
        {description}
      </p>
    </div>
  );
}
