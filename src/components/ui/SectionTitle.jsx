import RevealOnScroll from "./RevealOnScroll.jsx";

export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <RevealOnScroll className="mb-12 max-w-2xl">
      {eyebrow && (
        <span className="mb-2 inline-block font-display text-sm font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-inkSoft">{description}</p>}
    </RevealOnScroll>
  );
}
