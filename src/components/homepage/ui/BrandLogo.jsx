export function GSMark({ tone = 'light', className = 'h-8 w-auto' }) {
  const isDark = tone === 'dark'
  const gColor = isDark ? '#FFFFFF' : '#111B45'
  const bridgeColor = '#24C5D8'
  const sColor = isDark ? '#5EA2F5' : '#2875DB'

  return (
    <svg
      viewBox="0 0 60 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M26 11H16.5C11.25 11 7 15.25 7 20.5V27.5C7 32.75 11.25 37 16.5 37H25.5V24"
        stroke={gColor}
        strokeWidth="4.9"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        d="M16.5 24H28"
        stroke={bridgeColor}
        strokeWidth="4.9"
        strokeLinecap="butt"
      />
      <path
        d="M54 11H42C38.41 11 35.5 13.91 35.5 17.5C35.5 21.09 38.41 24 42 24H47.5C51.09 24 54 26.91 54 30.5C54 34.09 51.09 37 47.5 37H35"
        stroke={sColor}
        strokeWidth="4.9"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

export default function BrandLogo({ tone = 'light', variant = 'horizontal', size = 'md' }) {
  const isDark = tone === 'dark'

  if (variant === 'mark') {
    return <GSMark tone={tone} className={size === 'sm' ? 'h-7 w-auto' : 'h-9 w-auto'} />
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none sm:gap-3">
      <GSMark
        tone={tone}
        className={size === 'sm' ? 'h-7 w-auto shrink-0' : 'h-[30px] w-auto shrink-0'}
      />
      <span
        aria-hidden="true"
        className={`h-5 w-px shrink-0 transition-colors duration-200 ${
          isDark ? 'bg-white/25' : 'bg-corp-line-strong'
        }`}
      />
      <span
        className={`font-display whitespace-nowrap font-extrabold tracking-[0.06em] transition-colors duration-200 ${
          size === 'sm' ? 'text-[13px]' : 'text-[13.5px] sm:text-[15px]'
        } ${isDark ? 'text-white' : 'text-corp-navy'}`}
      >
        GS CONNECT{' '}
        <span className={isDark ? 'text-corp-cyan' : 'text-corp-blue'}>
          LABS
        </span>
      </span>
    </span>
  )
}
