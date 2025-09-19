import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex h-14 items-center justify-between">
          <a href="#" className="text-lg font-semibold text-slate-900">
            Mini Projeto
          </a>

          <div className="hidden md:flex items-center gap-5 text-sm text-slate-700">
            <a className="hover:text-slate-900">Início</a>
            <a className="hover:text-slate-900">Produtos</a>
            <a className="hover:text-slate-900">Sobre</a>
            <a className="hover:text-slate-900">Contato</a>
          </div>

          <button
            className="md:hidden p-2 text-slate-600"
            aria-label="Abrir menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-slate-200 py-2 text-sm text-slate-700">
            <a className="block px-2 py-2">Início</a>
            <a className="block px-2 py-2">Produtos</a>
            <a className="block px-2 py-2">Sobre</a>
            <a className="block px-2 py-2">Contato</a>
          </div>
        )}
      </div>
    </nav>
  );
}
