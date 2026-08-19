import React from 'react';

const services = [
  {id:'s1',title:'Wedding Photography', desc:'Full-day wedding photography focusing on storytelling.', img:'/images/weddings/s1.jpg'},
  {id:'s2',title:'Wedding Films / Videography', desc:'Cinematic short films and highlight reels.', img:'/images/events/s2.jpg'},
  {id:'s3',title:'Pre-Wedding Photography', desc:'Editorial pre-wedding sessions.', img:'/images/preweddings/s3.jpg'},
  {id:'s4',title:'Event Photography', desc:'Coverage for events and gatherings.', img:'/images/events/s4.jpg'},
  {id:'s5',title:'Portrait Photography', desc:'Personal and editorial portraits.', img:'/images/portraits/s5.jpg'}
];

export default function Services(){
  return (
    <section id="services" className="py-20">
      <h3 className="font-serif text-3xl">SERVICES</h3>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((s,idx)=> (
          <div key={s.id} className="group bg-black/20 p-6 rounded border border-white/5">
            <div className="text-text-muted text-sm">0{idx+1}</div>
            <h4 className="font-serif text-xl mt-2">{s.title}</h4>
            <p className="text-text-muted mt-3">{s.desc}</p>
            <a href={`#${s.id}`} className="mt-4 inline-block px-4 py-2 border border-white/10 rounded">Explore</a>
          </div>
        ))}
      </div>
    </section>
  );
}
