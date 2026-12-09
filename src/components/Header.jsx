import { ShieldAlert, Server } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b border-slate-800/80 bg-slate-900/70 backdrop-blur-md sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 border border-emerald-500/30 flex items-center justify-center shadow-lg shadow-emerald-950/40">
            <ShieldAlert className="h-6 w-6 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Traxión ChurnGuard
              </h1>
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                Eje: Clientes en Riesgo
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Customer Success &amp; Operaciones · Inteligencia Preventiva de Retención
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto px-3.5 py-2 rounded-full bg-slate-950/80 border border-emerald-500/30 shadow-inner">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <Server className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-xs font-medium text-emerald-300">
            Conectado a AWS EC2 + n8n AI Engine
          </span>
        </div>
      </div>
    </header>
  )
}
