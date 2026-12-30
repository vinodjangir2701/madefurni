export function StoryCard({ title, body }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-6">
      <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">{body}</p>
    </div>
  );
}
