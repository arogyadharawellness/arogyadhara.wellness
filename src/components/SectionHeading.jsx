export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`max-w-3xl ${isCentered ? 'mx-auto text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${
            light ? 'text-[#D4BA7A]' : 'text-[#2D6A4F]'
          }`}
        >
          <span
            className={`h-px w-6 ${light ? 'bg-[#D4BA7A]' : 'bg-[#B59449]'}`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-2.5 text-3xl font-semibold leading-tight sm:text-4xl ${
          light ? 'text-white' : 'text-[#1B4332]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-base leading-relaxed sm:text-lg ${
            light ? 'text-white/80' : 'text-[#525E56]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
