"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import siteConfig from '../config/siteConfig';

export default function Navbar(){
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(()=>{
    const onScroll = ()=> setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return ()=> window.removeEventListener('scroll', onScroll);
  },[]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? 'backdrop-blur bg-black/50 border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between h-20">
        <Link href="/" className="font-serif text-xl tracking-widest text-text-primary">{siteConfig.businessName}</Link>
        <nav className="hidden md:flex gap-8 items-center text-sm text-text-primary">
          <Link href="#work">WORK</Link>
          <Link href="#services">SERVICES</Link>
          <Link href="#packages">PACKAGES</Link>
          <Link href="#about">ABOUT</Link>
          <Link href="#contact">CONTACT</Link>
          <a href="#availability" className="ml-4 px-4 py-2 border border-white/10 rounded text-sm">CHECK AVAILABILITY</a>
        </nav>

        <div className="md:hidden">
          <button aria-label="menu" onClick={()=>setOpen(!open)} className="p-2">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-black/80 backdrop-blur border-t border-white/5">
          <div className="px-6 py-6 flex flex-col gap-4">
            <Link href="#work" onClick={()=>setOpen(false)}>WORK</Link>
            <Link href="#services" onClick={()=>setOpen(false)}>SERVICES</Link>
            <Link href="#packages" onClick={()=>setOpen(false)}>PACKAGES</Link>
            <Link href="#about" onClick={()=>setOpen(false)}>ABOUT</Link>
            <Link href="#contact" onClick={()=>setOpen(false)}>CONTACT</Link>
            <a href="#availability" className="mt-2 px-4 py-2 border border-white/10 rounded text-sm">CHECK AVAILABILITY</a>
          </div>
        </div>
      )}
    </header>
  );
}
