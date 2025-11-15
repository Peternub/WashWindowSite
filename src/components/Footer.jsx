import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>Чистые Окна</h3>
            <p>Профессиональная мойка окон с 2010 года</p>
          </div>
          <div className="footer-links">
            <a href="#home">Главная</a>
            <a href="#services">Услуги</a>
            <a href="#about">О нас</a>
            <a href="#contact">Контакты</a>
          </div>
          <div className="footer-social">
            <p>&copy; 2025 Чистые Окна. Все права защищены.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;