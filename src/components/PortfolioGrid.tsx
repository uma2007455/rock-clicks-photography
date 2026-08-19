import React from 'react';
import PortfolioCard from './PortfolioCard';

const categories = [
  {id:'weddings', title:'WEDDINGS', desc:'Cinematic wedding stories', img:'/images/weddings/w1.jpg'},
  {id:'preweddings', title:'PRE-WEDDINGS', desc:'Romantic pre-wedding editorials', img:'/images/preweddings/p1.jpg'},
  {id:'events', title:'EVENTS', desc:'Events and moments', img:'/images/events/e1.jpg'},
  {id:'portraits', title:'PORTRAITS', desc:'Portraits and editorial', img:'/images/portraits/o1.jpg'},
];

export default function PortfolioGrid(){
  return (
    <section id="work" className="py-20">
      <h3 className="font-serif text-3xl">RECENT STORIES</h3>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map(cat=> (
          <PortfolioCard key={cat.id} {...cat} />
        ))}
      </div>
    </section>
  );
}
