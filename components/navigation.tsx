"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b-2 border-primary/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-2xl">🍵</span>
            </div>
            <span className="font-serif text-2xl font-semibold tracking-tight text-primary">Matcharina</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-base font-medium hover:text-primary transition-colors">
              home
            </Link>
            <Link href="/menu" className="text-base font-medium hover:text-primary transition-colors">
              menu
            </Link>
            <Link href="/about" className="text-base font-medium hover:text-primary transition-colors">
              about us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2" aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-border">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-base font-medium hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                home
              </Link>
              <Link
                href="/menu"
                className="text-base font-medium hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                menu
              </Link>
              <Link
                href="/about"
                className="text-base font-medium hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                about us
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
