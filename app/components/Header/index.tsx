'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FaBars, FaTimes } from 'react-icons/fa'

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const toggle = useCallback(() => setOpen(v => !v), [])
  const close = useCallback(() => setOpen(false), [])

  // ESC fecha
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  // trava o scroll quando o menu abre
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
  }, [open])

  const linkBase =
    'uppercase tracking-wider text-[#20ff57] hover:text-[#9affb3] transition-colors duration-200'

  const linkActiveDesktop =
    'bg-black/60'

  const linkActiveMobile =
    'bg-black'

  const isActive = (href: string) => pathname === href

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-700 ">
      <div className="w-full px-4 h-16 flex items-center justify-between bg-red-400">
        
        <div className="flex flex-col leading-none">
          <h1 className="text-2xl font-semibold text-neutral-200">Paulo Teixeira</h1>
          <span className="text-sm text-amber-300">Full stack developer</span>
        </div>

        
        <nav className="hidden md:flex items-center gap-12">
          <Link
            href="/"
            className={`${linkBase} px-6 py-2 rounded ${isActive('/') ? linkActiveDesktop : ''}`}
          >
            Home
          </Link>
          <Link
            href="/project"
            className={`${linkBase} px-6 py-2 rounded ${isActive('/project') ? linkActiveDesktop : ''}`}
          >
            Projects
          </Link>
          <Link
            href="/contact"
            className={`${linkBase} px-6 py-2 rounded ${isActive('/contact') ? linkActiveDesktop : ''}`}
          >
            Contacts
          </Link>
        </nav>

        {/* Mobile trigger */}
        {/* <button
          onClick={toggle}
          aria-label="Open menu"
          aria-controls="mobile-drawer"
          aria-expanded={open}
          className="md:hidden text-2xl text-neutral-200 p-2 rounded active:scale-95"
        >
          <FaBars />
        </button> */}
      </div>

      {/* Overlay */}
      {open && (
        <button
          onClick={close}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[1px] md:hidden"
          aria-label="Close menu overlay"
        />
      )}

      {/* Mobile drawer */}
      {/* <aside
        id="mobile-drawer"
        className={`fixed z-50 inset-y-0 right-0 w-[60%] max-w-xs bg-[#191a1a] shadow-xl
                    transition-transform duration-300 md:hidden
                    ${open ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="relative h-full flex flex-col">
          <button
            onClick={close}
            aria-label="Close menu"
            className="absolute right-4 top-4 text-2xl text-neutral-200 p-1 rounded active:scale-95"
          >
            <FaTimes />
          </button>

          <div className="mt-16 flex flex-col">
            <Link
              href="/"
              onClick={close}
              className={`px-8 h-14 flex items-center text-lg ${linkBase} ${isActive('/') ? linkActiveMobile : ''}`}
            >
              Home
            </Link>
            <Link
              href="/project"
              onClick={close}
              className={`px-8 h-14 flex items-center text-lg ${linkBase} ${isActive('/project') ? linkActiveMobile : ''}`}
            >
              Projects
            </Link>
            <Link
              href="/contact"
              onClick={close}
              className={`px-8 h-14 flex items-center text-lg ${linkBase} ${isActive('/contact') ? linkActiveMobile : ''}`}
            >
              Contacts
            </Link>
          </div>
        </div>
      </aside> */}
    </header>
  )
}
