'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <div 
      className="w-full h-screen flex flex-col bg-repeat-y"
      style={{
        background: 'repeating-linear-gradient(0deg, #fff, #fff 4px, #eb1c24 5px, #eb1c24 9px)',
        paddingTop: '40px',
      }}
    >
      {/* Striped background pattern with overlay */}
      <div className="flex flex-col items-center justify-start h-full px-6 py-8 bg-black/10 overflow-y-auto">
        {/* Logo */}
        <div className="mb-12 text-center">
          <div className="w-24 h-24 rounded-full border-4 border-primary flex items-center justify-center bg-white mx-auto mb-4">
            <div className="text-center">
              <div className="text-primary font-bold text-2xl">S&L</div>
              <div className="text-xs text-secondary">DINER</div>
            </div>
          </div>
          <h2 className="text-xs font-bold text-secondary mt-2">Real American Family Diner</h2>
        </div>

        {/* Navigation */}
        <nav className="space-y-1 w-full text-center">
          <Link
            href="/"
            className={`block py-3 px-4 font-bold text-sm transition-colors ${
              isActive('/') 
                ? 'text-primary bg-white/20' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            • HOME •
          </Link>
          <Link
            href="/menu"
            className={`block py-3 px-4 font-bold text-sm transition-colors ${
              isActive('/menu') 
                ? 'text-primary bg-white/20' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            MENU
          </Link>
          <Link
            href="/booking"
            className={`block py-3 px-4 font-bold text-sm transition-colors ${
              isActive('/booking') 
                ? 'text-primary bg-white/20' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            BOOKING
          </Link>
          <Link
            href="/order"
            className={`block py-3 px-4 font-bold text-sm transition-colors ${
              isActive('/order') 
                ? 'text-primary bg-white/20' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            ORDER
          </Link>
          <Link
            href="/contact"
            className={`block py-3 px-4 font-bold text-sm transition-colors ${
              isActive('/contact') 
                ? 'text-primary bg-white/20' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            CONTACT US
          </Link>
          <Link
            href="/more"
            className={`block py-3 px-4 font-bold text-sm transition-colors ${
              isActive('/more') 
                ? 'text-primary bg-white/20' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            MORE <span className="text-xs">{'<'}</span>
          </Link>
        </nav>

        {/* Social Media - Space filler */}
        <div className="mt-auto flex justify-center gap-6 pb-8">
          <a 
            href="#facebook" 
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary hover:text-primary hover:bg-primary/10 transition"
            title="Facebook"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a 
            href="#instagram" 
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary hover:text-primary hover:bg-primary/10 transition"
            title="Instagram"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.322a1.44 1.44 0 110 2.881 1.44 1.44 0 010-2.881z"/>
            </svg>
          </a>
          <a 
            href="#messenger" 
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary hover:text-primary hover:bg-primary/10 transition"
            title="Messenger"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M0 12c0 6.627 5.373 12 12 12s12-5.373 12-12S18.627 0 12 0 0 5.373 0 12zm6.5-1c-.828 0-1.5.672-1.5 1.5S5.672 13 6.5 13H8v2.5c0 .828.672 1.5 1.5 1.5h1v-4h2.5c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5h-4V8.5C8 7.672 7.328 7 6.5 7h-1v4H3c-.828 0-1.5.672-1.5 1.5s.672 1.5 1.5 1.5h3.5z"/>
            </svg>
          </a>
        </div>

        {/* Language selector */}
        <div className="flex justify-center gap-2 pb-4 text-xs">
          <span className="text-secondary">🇬🇧</span>
          <span className="text-secondary">🇻🇳</span>
        </div>
      </div>
    </div>
  )
}
