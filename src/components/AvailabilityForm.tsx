"use client";
import React, { useState } from 'react';
import siteConfig from '../config/siteConfig';

export default function AvailabilityForm(){
  const [form, setForm] = useState({name:'',phone:'',email:'',eventType:'Wedding',date:'',location:'',service:'Wedding Photography',message:''});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e:any){
    setForm({...form,[e.target.name]: e.target.value});
  }

  function handleSubmit(e:any){
    e.preventDefault();
    // Mock submission
    setTimeout(()=> setSubmitted(true),700);
  }

  const waMessage = `Hello, my name is ${form.name || '[Name]'}.%0AEvent:%20${form.eventType}%0ADate:%20${form.date || '[Date]'}%0ALocation:%20${form.location || '[Location]'}%0AService:%20${form.service}`;
  const waUrl = `https://wa.me/${(siteConfig.whatsapp || '')}?text=${encodeURIComponent(waMessage)}`;

  return (
    <section id="availability" className="py-20">
      <h3 className="font-serif text-3xl">LET'S PLAN YOUR DAY.</h3>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="p-3 rounded bg-black/20 w-full" required />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="p-3 rounded bg-black/20 w-full" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="p-3 rounded bg-black/20 w-full" />
            <select name="eventType" value={form.eventType} onChange={handleChange} className="p-3 rounded bg-black/20 w-full">
              <option>Wedding</option>
              <option>Pre-Wedding</option>
              <option>Event</option>
              <option>Portrait</option>
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="date" value={form.date} onChange={handleChange} placeholder="Event Date" type="date" className="p-3 rounded bg-black/20 w-full" />
            <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className="p-3 rounded bg-black/20 w-full" />
          </div>
          <select name="service" value={form.service} onChange={handleChange} className="p-3 rounded bg-black/20 w-full">
            <option>Wedding Photography</option>
            <option>Wedding Films / Videography</option>
            <option>Pre-Wedding Photography</option>
            <option>Event Photography</option>
            <option>Portrait Photography</option>
          </select>
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" className="p-3 rounded bg-black/20 w-full h-32" />
          <div className="flex gap-4">
            <button type="submit" className="px-6 py-3 bg-accent text-black rounded">CHECK AVAILABILITY</button>
            <a href={waUrl} target="_blank" rel="noreferrer" className="px-6 py-3 border border-white/10 rounded">ENQUIRE ON WHATSAPP</a>
          </div>
          {submitted && <div className="text-text-muted mt-4">Thank you — this is a demo confirmation. Integrate a backend to process real enquiries.</div>}
        </form>

        <div className="bg-black/20 p-6 rounded border border-white/5">
          <h4 className="font-serif text-xl">Contact</h4>
          <p className="mt-3 text-text-muted">{siteConfig.businessName} — {siteConfig.location}</p>
          <p className="mt-2 text-text-muted">Phone: {siteConfig.phone || '[CLIENT PHONE]'}</p>
          <p className="mt-2 text-text-muted">WhatsApp: {siteConfig.whatsapp || '[CLIENT WHATSAPP]'}</p>
          <p className="mt-6 text-text-muted">Note: This is a demo form; replace the client-side mock with your production enquiry endpoint.</p>
        </div>
      </div>
    </section>
  );
}
