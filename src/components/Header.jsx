export default function Header() {
  return (
    <header className="h-14 border-b border-[#27272A] border-t-2 border-t-[#F5821F] bg-[#0C0C0E]/95 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {/* Logotipo geométrico minimalista Grupo Traxión */}
          <svg
            width="22"
            height="18"
            viewBox="0 0 22 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M2 16L8.5 2H12.5L6 16H2Z"
              fill="#F5821F"
            />
            <path
              d="M10.5 16L17 2H20.5L14 16H10.5Z"
              fill="#9AD7E4"
            />
          </svg>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[11px] sm:text-xs tracking-wider uppercase truncate"
          >
            <span className="text-zinc-100 font-bold">TRAXIÓN</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-300 font-medium">CHURNGUARD</span>
            <span className="hidden sm:inline text-zinc-600">/</span>
            <span className="hidden sm:inline text-[#9AD7E4]/80">RETENCIÓN B2B</span>
          </nav>
        </div>

        <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#141417] border border-[#27272A] shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#38BDF8]" />
          </span>
          <span className="font-mono text-[11px] text-[#9AD7E4] tracking-tight">
            AWS EC2 · n8n Active
          </span>
        </div>
      </div>
    </header>
  )
}
