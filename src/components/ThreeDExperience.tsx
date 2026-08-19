"use client";
import React, { Suspense, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Lazy-load the R3F Canvas to keep initial JS small
const CameraSphere = dynamic(() => import('./_Three/CameraSphere'), { ssr: false });

export default function ThreeDExperience(){
  const [canRender, setCanRender] = useState(false);

  useEffect(()=>{
    // Respect reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!prefersReduced){
      setCanRender(true);
    }
  },[]);

  if(!canRender) return (
    <div className="w-full h-64 bg-gradient-to-b from-black/30 to-transparent rounded-md border border-white/5 flex items-center justify-center">
      <img src="/images/weddings/placeholder-lens.svg" alt="3D lens placeholder" style={{width:160}} />
    </div>
  );

  return (
    <div className="w-full h-64 rounded-md overflow-hidden border border-white/5">
      <Suspense fallback={<div className="w-full h-full bg-black/20" />}>
        <CameraSphere />
      </Suspense>
    </div>
  );
}
