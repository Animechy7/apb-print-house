export function TestimonialCard({
  name,
  quote,
}: {
  name: string;
  quote: string;
}) {
  return (
    <blockquote className="surface-panel feature-card animate-enter h-full p-6">
      <p className="text-base leading-8 text-slate-700">&ldquo;{quote}&rdquo;</p>
      <footer className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
        {name}
      </footer>
    </blockquote>
  );
}
