import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Профессиональная мойка окон</h1>
          <p className="hero-subtitle">Чистота и блеск ваших окон без лишних усилий</p>
          <a href="#contact" className="btn hero-btn">Заказать услугу</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;