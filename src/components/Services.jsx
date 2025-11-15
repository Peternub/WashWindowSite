import React from 'react';
import './Services.css';

const Services = () => {
  const servicesData = [
    {
      id: 1,
      title: "Мойка окон в домах",
      description: "Профессиональная очистка окон в частных домах с использованием специальных средств и оборудования."
    },
    {
      id: 2,
      title: "Мойка окон в офисах",
      description: "Регулярное обслуживание окон в офисных зданиях для поддержания чистоты и профессионального образа."
    },
    {
      id: 3,
      title: "Мойка окон на высоте",
      description: "Безопасная и качественная мойка окон на большой высоте с использованием альпинистского снаряжения."
    },
    {
      id: 4,
      title: "Мойка фасадов зданий",
      description: "Комплексная очистка фасадов зданий от загрязнений различного происхождения."
    }
  ];

  return (
    <section className="services section" id="services">
      <div className="container">
        <h2 className="section-title">Наши услуги</h2>
        <div className="services-grid">
          {servicesData.map(service => (
            <div className="service-card" key={service.id}>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;