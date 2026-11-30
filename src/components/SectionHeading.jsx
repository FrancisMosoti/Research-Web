export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div className={`mb-10 ${centered ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-bold text-brand-blue md:text-4xl">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-2xl leading-7 text-slate-600 ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
