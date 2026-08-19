import React from 'react';

const testimonials = [
  {id:'t1',text:'"Beautiful photography and a calm, professional approach." — Placeholder Client'},
  {id:'t2',text:'"Captured moments that felt like a film." — Placeholder Client'}
];

export default function Testimonials(){
  return (
    <section className="py-20">
      <h3 className="font-serif text-3xl">TESTIMONIALS</h3>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map(t=> (
          <blockquote key={t.id} className="bg-black/20 p-6 rounded border border-white/5">{t.text}</blockquote>
        ))}
      </div>
    </section>
  );
}
