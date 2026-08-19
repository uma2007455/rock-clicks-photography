import React from 'react';

const packages = [
  {id:'basic',title:'BASIC', items:['Coverage: 6 hours','Photography: Yes','Videography: No','Album: Optional','Add-ons: Available']},
  {id:'premium',title:'PREMIUM', items:['Coverage: 10 hours','Photography: Yes','Videography: Yes (Highlights)','Album: Included (softcover)','Add-ons: Available']},
  {id:'custom',title:'CUSTOM', items:['Coverage: Custom','Photography: Custom','Videography: Custom','Album: Custom','Add-ons: Custom']}
];

export default function Packages(){
  return (
    <section id="packages" className="py-20">
      <h3 className="font-serif text-3xl">PACKAGES</h3>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {packages.map(p=> (
          <div key={p.id} className="bg-black/20 p-6 rounded border border-white/5">
            <h4 className="font-serif text-xl">{p.title}</h4>
            <ul className="mt-4 text-text-muted space-y-2">
              {p.items.map(i=> <li key={i}>{i}</li>)}
            </ul>
            <div className="mt-6">
              <button className="px-4 py-2 bg-accent text-black rounded">REQUEST PACKAGE</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
