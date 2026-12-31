import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  className = '',
}) {
  const isDark = tone === 'dark'

  return (
    <Reveal className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${
            isDark ? 'text-corp-teal-soft' : 'text-corp-blue'
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-px w-6 ${isDark ? 'bg-corp-teal-soft' : 'bg-corp-blue'}`}
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3.5 font-display text-[1.85rem] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[2.25rem] lg:text-[2.5rem] ${
          isDark ? 'text-white' : 'text-corp-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-[1.68] ${
            isDark ? 'text-slate-300' : 'text-corp-muted'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
