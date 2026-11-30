export default function PageHero({
  eyebrow = "TVET CDACC",
  title,
  description,
}) {
  return (
    <section className="relative overflow-hidden bg-brand-blue px-6 py-20 text-white md:py-24">
      <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-brand-secondary/40 blur-3xl" />
      <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-brand-orange/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
          {eyebrow}
        </p>

        <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          {title}
        </h1>

        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
