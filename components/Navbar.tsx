"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [show, setShow] = useState(true) // controls visibility
  const [lastScroll, setLastScroll] = useState(0)

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto"
  }, [open])

  // Hide navbar on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY
      if (currentScroll > lastScroll && currentScroll > 50) {
        // scrolling down
        setShow(false)
      } else {
        // scrolling up
        setShow(true)
      }
      setLastScroll(currentScroll)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScroll])

  return (
    <>
      {/* Floating Navbar */}
      <nav
        className={`fixed top-6 left-1/2 z-40 w-[93%] max-w-8xl -translate-x-1/2 transition-transform duration-300 ${
          show ? "translate-y-0" : "-translate-y-32"
        }`}
      >
        <div className="flex items-center justify-between rounded-full bg-white/80 px-6 py-2 backdrop-blur-md border border-black/5">

          {/* Logo */}
          <Link href="/" className="text-lg font-semibold">
            MENSWEAR  
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 font-semibold hover:text-gray-700 transition-colors">
            <Link href="#features">Home</Link>
            <Link href="#Contact">Styles</Link>
            <Link href="#about">About</Link>
            <Link href="#features">Features</Link>
          </div>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden md:inline-flex rounded-full bg-black px-5 py-1 text-sm text-white"
          >
            Contact
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5 p-3"
          >
            <span className="h-0.5 w-6 bg-black" />
            <span className="h-0.5 w-6 bg-black" />
            <span className="h-0.5 w-6 bg-black" />
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Menu */}
      {open && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">

          {/* Top */}
          <div className="flex items-center justify-between px-6 py-6 border-b">
            <span className="text-lg font-semibold">MENSWEAR</span>
            <button
              onClick={() => setOpen(false)}
              className="text-4xl leading-none"
            >
              ×
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-1 flex-col items-center justify-center gap-10 text-2xl">
            <Link onClick={() => setOpen(false)} href="#features">
              Home
            </Link>
            <Link onClick={() => setOpen(false)} href="#pricing">
              Styles
            </Link>
            <Link onClick={() => setOpen(false)} href="#about">
              About
            </Link>
            <Link onClick={() => setOpen(false)} href="#about">
              Features
            </Link>

            <Link
              onClick={() => setOpen(false)}
              href="/contact"
              className="mt-10 rounded-full bg-black px-8 py-4 text-white text-lg"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
