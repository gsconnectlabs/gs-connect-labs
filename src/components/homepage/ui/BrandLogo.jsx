export function GSMark({ tone = 'light', className = 'h-8 w-auto' }) {
  const isDark = tone === 'dark'
  const gColor = isDark ? '#FFFFFF' : '#101D32'
  const bridgeColor = isDark ? '#48B2B8' : '#2B8C91'
  const sColor = isDark ? '#5A96E8' : '#2463B8'

  return (
    <svg
      viewBox="0 0 56 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M23.5 11H14.5C10.08 11 6.5 14.58 6.5 19V29C6.5 33.42 10.08 37 14.5 37H22.8V24"
        stroke={gColor}
        strokeWidth="5.2"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        d="M14.5 24H25.4"
        stroke={bridgeColor}
        strokeWidth="5.2"
        strokeLinecap="butt"
      />
      <path
        d="M49.5 11H38.5C34.63 11 31.5 13.91 31.5 17.5C31.5 21.09 34.63 24 38.5 24H42.5C46.37 24 49.5 26.91 49.5 30.5C49.5 34.09 46.37 37 42.5 37H30.5"
        stroke={sColor}
        strokeWidth="5.2"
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
    <span className="inline-flex items-center gap-3 select-none">
      <GSMark
        tone={tone}
        className={size === 'sm' ? 'h-7 w-auto shrink-0' : 'h-[30px] w-auto shrink-0'}
      />
      <span
        aria-hidden="true"
        className={`h-5 w-px shrink-0 transition-colors duration-200 ${
          isDark ? 'bg-white/20' : 'bg-corp-line-strong'
        }`}
      />
      <span
        className={`font-display whitespace-nowrap font-extrabold tracking-[0.06em] transition-colors duration-200 ${
          size === 'sm' ? 'text-[13px]' : 'text-[14px] sm:text-[15px]'
        } ${isDark ? 'text-white' : 'text-corp-navy'}`}
      >
        GS CONNECT{' '}
        <span className={isDark ? 'text-corp-blue-soft' : 'text-corp-blue'}>
          LABS
        </span>
      </span>
    </span>
  )
}
