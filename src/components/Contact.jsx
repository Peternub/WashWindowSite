import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Здесь будет логика отправки формы
    alert('Спасибо за ваш запрос! Мы свяжемся с вами в ближайшее время.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <h2 className="section-title">Свяжитесь с нами <span style={{fontSize: '1rem', fontWeight: 'normal'}}>(эта страница за доп плату)</span></h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Контактная информация</h3>
            <div className="contact-item">
              <strong>Телефон:</strong>
              <p>+7 (XXX) XXX-XX-XX</p>
            </div>
            <div className="contact-item">
              <strong>Email:</strong>
              <p>info@cleanwindows.ru</p>
            </div>
            <div className="contact-item">
              <strong>Адрес:</strong>
              <p>г. Москва, ул. Примерная, д. 1</p>
            </div>
            <div className="contact-item">
              <strong>Рабочее время:</strong>
              <p>Пн-Пт: 9:00 - 18:00</p>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Ваш email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                name="phone"
                placeholder="Ваш телефон"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Ваше сообщение"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn">Отправить запрос</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;