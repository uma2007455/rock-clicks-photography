import React from 'react';
import siteConfig from '../config/siteConfig';

export default function Footer(){
  return (
    <footer className="mt-20 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h3 className="font-serif text-2xl">{siteConfig.businessName}</h3>
          <p className="text-text-muted mt-3">{siteConfig.location}</p>
        </div>
        <div className="text-text-muted">
          <div>Phone: {siteConfig.phone || '[CLIENT PHONE]'}</div>
          <div>WhatsApp: {siteConfig.whatsapp || '[CLIENT WHATSAPP]'}</div>
          <div>Instagram: {siteConfig.instagram || '[CLIENT INSTAGRAM]'}</div>
        </div>
      </div>
      <div className="mt-8 text-center text-sm text-text-muted">Content supplied by Rock Clicks Photography. Demo site — replace placeholders with client content.</div>
    </footer>
  );
}
