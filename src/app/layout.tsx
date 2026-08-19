import React from 'react';
import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Rock Clicks Photography | Wedding & Event Photography in Eluru',
  description: 'Cinematic wedding and event photography based in Eluru. Explore editorial wedding stories, services and check availability.'
};

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en">
      <head>
        {/* Tailwind CDN as a build-time workaround for this environment */}
        <script dangerouslySetInnerHTML={{__html: `tailwind.config = { theme: { extend: { colors: { accent: '#C8B89A' } } } };`} } />
        <script src="https://cdn.tailwindcss.com"></script>
        <style>{`:root{--bg:#090909;--bg-2:#111111;--text:#F5F1E8;--muted:#B9B2A6;--accent:#C8B89A} html,body{height:100%;margin:0} body{background:linear-gradient(180deg,var(--bg),var(--bg-2));color:var(--text);font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}`}</style>
      </head>
      <body className="antialiased bg-bg text-text-primary">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
