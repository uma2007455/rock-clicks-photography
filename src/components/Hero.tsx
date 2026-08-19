"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import siteConfig from '../config/siteConfig';
import ThreeDExperience from './ThreeDExperience';

export default function Hero(){
  return (
    <section id="home" className="relative h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/weddings/hero.jpg" alt="Hero image" fill style={{objectFit:'cover'}} priority sizes="100vw"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto h-full flex items-center px-6 md:px-8">
        <div className="w-full md:w-2/3">
          <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:0.3,duration:0.8}} className="font-serif text-4xl md:text-6xl leading-tight">WE CAPTURE<br/>THE MOMENTS<br/>YOU NEVER<br/>WANT TO FORGET.</motion.h1>
          <motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.6}} className="mt-6 text-text-muted">Wedding • Pre-Wedding • Events • Portraits</motion.p>

          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.9}} className="mt-8 flex gap-4">
            <a href="#work" className="px-6 py-3 bg-accent text-black rounded-md font-medium">EXPLORE OUR STORIES</a>
            <a href="#availability" className="px-6 py-3 border border-white/10 rounded-md text-text-primary">CHECK AVAILABILITY</a>
          </motion.div>
        </div>

        <div className="hidden md:block md:w-1/3 relative">
          <ThreeDExperience />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 text-text-muted text-sm">Scroll to explore ↓</div>
    </section>
  );
}
