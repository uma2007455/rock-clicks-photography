import React from 'react';
import Image from 'next/image';

export default function PortfolioCard({id, title, desc, img}:{id:string,title:string,desc:string,img:string}){
  return (
    <article className="relative group rounded overflow-hidden">
      <div className="relative h-72 md:h-96">
        <Image src={img} alt={title} fill style={{objectFit:'cover'}} className="group-hover:scale-105 transition-transform duration-500"/>
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors"></div>
      </div>
      <div className="absolute left-6 bottom-6 text-white">
        <h4 className="font-serif text-2xl">{title}</h4>
        <p className="text-text-muted">{desc}</p>
        <a href={`#${id}-gallery`} className="mt-4 inline-block px-4 py-2 border border-white/10 rounded">VIEW STORY</a>
      </div>
    </article>
  );
}
