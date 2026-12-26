import { Bookmark, Calendar, QrCode, ShieldCheck } from 'lucide-react'

function QuickVaultPlate() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-300/80">
          Product Specimen · 01
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-corp-teal-soft">
          Android App
        </span>
      </div>

      {/* Tactile stacked index-card emblem (not a fake dashboard) */}
      <div className="my-6 flex items-center justify-center">
        <div className="relative h-[126px] w-[220px]">
          <div
            aria-hidden="true"
            className="absolute inset-x-3 -top-2 h-full rounded-sm border border-white/10 bg-[#1B2F4D]"
          />
          <div className="relative flex h-full flex-col justify-between rounded-sm border border-white/15 bg-[#15253E] p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-corp-blue text-white">
                <Bookmark className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
              </div>
              <span className="h-px w-10 bg-corp-teal-soft/70" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-lg font-bold tracking-[-0.01em] text-white">
                QuickVault
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300/85">
                Quick-access saved information
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="font-mono text-[10px] text-slate-400">
        Visual identity placeholder · Screenshot pending
      </p>
    </div>
  )
}

function IllamNaalkaatiPlate() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B6257]">
          Product Specimen · 02
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2B8C91]">
          Offline-First
        </span>
      </div>

      {/* Editorial desk-calendar sheet emblem */}
      <div className="my-6 flex items-center justify-center">
        <div className="w-[220px] overflow-hidden rounded-sm border border-[#DDD5CA] bg-white shadow-corp-xs">
          <div className="flex items-center justify-between bg-corp-navy px-4 py-2.5 text-white">
            <span className="font-display text-[11px] font-semibold tracking-[0.06em]">
              NAALKAATI
            </span>
            <Calendar className="h-3.5 w-3.5 text-corp-teal-soft" strokeWidth={1.85} aria-hidden="true" />
          </div>
          <div className="px-4 py-5 text-center">
            <p className="font-display text-[2.1rem] font-extrabold leading-none tracking-[-0.03em] text-corp-navy">
              இல்லம்
            </p>
            <div className="mx-auto mt-3 h-px w-10 bg-corp-teal" aria-hidden="true" />
            <p className="mt-2.5 text-[11px] font-medium text-corp-muted">
              Tamil cultural calendar reference
            </p>
          </div>
        </div>
      </div>

      <p className="font-mono text-[10px] text-[#7D7367]">
        Visual identity placeholder · Screenshot pending
      </p>
    </div>
  )
}

function UpiQrPlate() {
  const squares = [
    1, 1, 1, 0, 1,
    1, 0, 1, 1, 0,
    1, 1, 1, 0, 1,
    0, 1, 0, 1, 1,
    1, 0, 1, 1, 0,
  ]

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#4E6B70]">
          Product Specimen · 03
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-corp-teal">
          Payment Utility
        </span>
      </div>

      {/* Minimalist typographic QR card emblem */}
      <div className="my-6 flex items-center justify-center">
        <div className="flex w-[240px] items-center gap-4 rounded-sm border border-[#CAD8DA] bg-white p-4 shadow-corp-xs">
          <div
            aria-hidden="true"
            className="grid h-[76px] w-[76px] shrink-0 grid-cols-5 gap-[3px] border border-[#DDE7E8] bg-[#F5F9F9] p-2"
          >
            {squares.map((on, i) => (
              <span key={i} className={on ? 'bg-corp-navy' : 'bg-transparent'} />
            ))}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-corp-teal">
              <QrCode className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em]">
                Illustrative
              </span>
            </div>
            <p className="mt-1.5 font-display text-base font-bold text-corp-navy">
              UPI QR Pay
            </p>
            <p className="mt-0.5 text-[10px] leading-snug text-corp-muted">
              Not a scannable payment code
            </p>
          </div>
        </div>
      </div>

      <p className="font-mono text-[10px] text-[#5B777C]">
        Visual identity placeholder · Screenshot pending
      </p>
    </div>
  )
}

function CareGuruPlate() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#5A6577]">
          Product Specimen · 04
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-corp-blue">
          Windows Utility
        </span>
      </div>

      {/* Minimalist desktop utility frame emblem */}
      <div className="my-6 flex items-center justify-center">
        <div className="w-[236px] overflow-hidden rounded-sm border border-[#CFD6E2] bg-white shadow-corp-xs">
          <div className="flex items-center justify-between border-b border-[#E2E6EC] bg-[#F7F8FA] px-3.5 py-2">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-corp-slate">
              CareGuru.exe
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-corp-blue" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-3.5 p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-corp-navy text-corp-teal-soft">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-corp-navy">
                Device Care Assistant
              </p>
              <p className="mt-0.5 text-[11px] text-corp-muted">
                System monitoring project
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="font-mono text-[10px] text-[#667185]">
        Visual identity placeholder · Screenshot pending
      </p>
    </div>
  )
}

export default function ProductMockup({ type }) {
  switch (type) {
    case 'quickvault':
      return <QuickVaultPlate />
    case 'calendar':
      return <IllamNaalkaatiPlate />
    case 'upi':
      return <UpiQrPlate />
    case 'careguru':
      return <CareGuruPlate />
    default:
      return null
  }
}
