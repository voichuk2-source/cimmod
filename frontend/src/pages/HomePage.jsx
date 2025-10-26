import React, { useState } from 'react';
import { Laptop, Smartphone, Tablet, Gamepad2, WashingMachine, HardDrive, Phone, Mail, MapPin, Clock, Star, CheckCircle2, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import { mockServices, mockPrices, mockTestimonials, mockGallery } from '../mock';

const iconMap = {
  Laptop,
  Smartphone,
  Tablet,
  Gamepad2,
  WashingMachine,
  HardDrive
};

const HomePage = () => {
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    device: '',
    issue: ''
  });

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', bookingForm);
    toast.success('Ваш запит прийнято! Ми зв\'яжемося з вами найближчим часом.');
    setBookingForm({ name: '', phone: '', device: '', issue: '' });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    toast.success('Дякуємо за звернення! Ми відповімо вам якнайшвидше.');
    setContactForm({ name: '', email: '', message: '' });
  };

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="homepage">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold text-orange-500">CIMM</div>
            <div className="text-sm text-gray-600 hidden md:block">Комп'ютери та Ремонт</div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-gray-700 hover:text-orange-500 transition-colors">Послуги</a>
            <a href="#prices" className="text-gray-700 hover:text-orange-500 transition-colors">Ціни</a>
            <a href="#gallery" className="text-gray-700 hover:text-orange-500 transition-colors">Галерея</a>
            <a href="#testimonials" className="text-gray-700 hover:text-orange-500 transition-colors">Відгуки</a>
            <a href="#contact" className="text-gray-700 hover:text-orange-500 transition-colors">Контакти</a>
          </nav>
          <a href="tel:+380974178788" className="text-orange-500 font-semibold hover:text-orange-600 transition-colors">
            +38 097 417 8788
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Професійний ремонт техніки в
                <span className="text-orange-500"> Одесі</span>
              </h1>
              <p className="text-xl text-gray-600">
                Ноутбуки • Телефони • Планшети • Ігрові приставки
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-700">Безкоштовна діагностика</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-700">Гарантія якості</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-700">Швидкий ремонт</span>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <Button onClick={scrollToBooking} size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                  Записатися на ремонт
                </Button>
                <Button variant="outline" size="lg" className="border-orange-500 text-orange-500 hover:bg-orange-50">
                  <a href="tel:+380974178788">Зателефонувати</a>
                </Button>
              </div>
              <div className="flex items-center gap-4 pt-4 text-gray-600">
                <Clock className="w-5 h-5 text-orange-500" />
                <span className="font-medium">Пн-Сб: 10:00 - 18:00</span>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://customer-assets.emergentagent.com/job_gadget-fix-center/artifacts/50glehzf_IMG_0941.jpeg" 
                alt="CIMM Computers" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Наші послуги</h2>
            <p className="text-xl text-gray-600">Професійний ремонт та обслуговування вашої техніки</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockServices.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <Card key={service.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-orange-500">
                  <CardHeader>
                    <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
                      <IconComponent className="w-7 h-7 text-orange-500" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Prices Section */}
      <section id="prices" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Прайс-лист</h2>
            <p className="text-xl text-gray-600">Приблизна вартість послуг (точна ціна після діагностики)</p>
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {mockPrices.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-4 hover:bg-gray-50 transition-colors">
                    <span className="text-gray-700">{item.service}</span>
                    <span className="font-semibold text-orange-500">{item.price}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <p className="text-center text-gray-600 mt-6">
            * Діагностика завжди безкоштовна. Остаточна ціна залежить від складності ремонту.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Галерея робіт</h2>
            <p className="text-xl text-gray-600">Приклади нашої роботи</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockGallery.map((image) => (
              <div key={image.id} className="group relative overflow-hidden rounded-xl aspect-video bg-gray-200 hover:shadow-xl transition-all duration-300">
                <img 
                  src={image.url} 
                  alt={image.alt} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-medium p-4">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Відгуки клієнтів</h2>
            <p className="text-xl text-gray-600">Що кажуть наші клієнти</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
                      ))}
                    </div>
                  </div>
                  <CardDescription className="text-xs text-orange-500">{testimonial.service}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">{testimonial.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 px-4 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Записатися на ремонт</h2>
            <p className="text-xl text-gray-600">Залиште заявку і ми зв'яжемося з вами протягом 15 хвилин</p>
          </div>
          <Card className="border-t-4 border-t-orange-500 shadow-xl">
            <CardContent className="p-8">
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ваше ім'я</label>
                  <Input 
                    required
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                    placeholder="Введіть ваше ім'я"
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Телефон</label>
                  <Input 
                    required
                    type="tel"
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                    placeholder="+380 (XX) XXX-XX-XX"
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Тип пристрою</label>
                  <Input 
                    required
                    value={bookingForm.device}
                    onChange={(e) => setBookingForm({...bookingForm, device: e.target.value})}
                    placeholder="Наприклад: iPhone 12, MacBook Pro, PlayStation 5"
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Опис проблеми</label>
                  <Textarea 
                    required
                    value={bookingForm.issue}
                    onChange={(e) => setBookingForm({...bookingForm, issue: e.target.value})}
                    placeholder="Опишіть що сталося з пристроєм..."
                    rows={4}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
                <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white" size="lg">
                  <Send className="w-4 h-4 mr-2" />
                  Надіслати заявку
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Контакти</h2>
            <p className="text-xl text-gray-600">Зв'яжіться з нами зручним способом</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Телефон</h3>
                      <a href="tel:+380974178788" className="text-orange-500 hover:text-orange-600 text-lg">
                        +38 097 417 8788
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Години роботи</h3>
                      <p className="text-gray-600">Понеділок - Субота</p>
                      <p className="text-gray-900 font-medium">10:00 - 18:00</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Адреса</h3>
                      <p className="text-gray-600">м. Одеса, Україна</p>
                      <p className="text-sm text-orange-500 mt-1">cimm.od.ua</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-t-4 border-t-orange-500 shadow-lg">
              <CardHeader>
                <CardTitle>Напишіть нам</CardTitle>
                <CardDescription>Ми відповімо якнайшвидше</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ім'я</label>
                    <Input 
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      placeholder="Ваше ім'я"
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <Input 
                      required
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      placeholder="your@email.com"
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Повідомлення</label>
                    <Textarea 
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      placeholder="Ваше повідомлення..."
                      rows={4}
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                    <Send className="w-4 h-4 mr-2" />
                    Надіслати
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4">CIMM Computers</h3>
              <p className="text-gray-400">Професійний ремонт та обслуговування комп'ютерної техніки в Одесі</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Послуги</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Ремонт ноутбуків</li>
                <li>Ремонт телефонів</li>
                <li>Ремонт планшетів</li>
                <li>Чистка приставок</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Контакти</h4>
              <ul className="space-y-2 text-gray-400">
                <li>+38 097 417 8788</li>
                <li>м. Одеса</li>
                <li>Пн-Сб: 10:00 - 18:00</li>
                <li className="text-orange-500">cimm.od.ua</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2025 CIMM Computers. Всі права захищені.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;