import React from 'react';
import heroSantaImg from '../assets/hero-santa-mobile.jpg';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  return (
    <section className="hero" aria-label="Christmas Hero Section">
      <div className="hero__media">
        <img
          src={heroSantaImg}
          alt="Festive Santa Claus greeting card saying Naughty or Nice? Ho! Ho! Ho! Merry Christmas!"
          className="hero__bg-image"
        />
      </div>

      <div className="hero__gold-boundary" aria-hidden="true" />
    </section>
  );
};
