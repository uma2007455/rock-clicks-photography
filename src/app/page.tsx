import React from 'react';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import PortfolioGrid from '../components/PortfolioGrid';
import Services from '../components/Services';
import Packages from '../components/Packages';
import AvailabilityForm from '../components/AvailabilityForm';
import Testimonials from '../components/Testimonials';

export default function Page(){
  return (
    <>
      <Hero />
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <Intro />
        <PortfolioGrid />
        <Services />
        <Packages />
        <Testimonials />
        <AvailabilityForm />
      </div>
    </>
  );
}
