import React from 'react';
import { Helmet } from 'react-helmet';
import { Gamepad2, Settings, Wind, Wrench } from 'lucide-react';

const ConsoleCleaningPage = () => {
  const consolePrices = [
    { console: 'PlayStation 5', price: '1800 грн', description: 'Повна чистка, заміна термопасти, профілактика' },
    { console: 'PlayStation 4', price: '700 грн', description: 'Чистка від пилу, заміна термопасти' },
    { console: 'PlayStation 4 Pro', price: '900 грн', description: 'Чистка, заміна термопасти, профілактика системи' },
    { console: 'Xbox Series X', price: '1800 грн', description: 'Повна чистка, заміна термопасти' },
    { console: 'Xbox One', price: '700 грн', description: 'Чистка від пилу, профілактика' },
    { console: 'Nintendo Switch', price: '1200 грн', description: 'Чистка, заміна термопасти, калібрування' }
  ];

  const services = [
    {
      icon: Wind,
      title: 'Чистка від пилу',
      description: 'Повне очищення внутрішніх компонентів від пилу та бруду'
    },
    {
      icon: Settings,
      title: 'Заміна термопасти',
      description: 'Оновлення термоінтерфейсу для кращого охолодження'
    },
    {
      icon: Wrench,
      title: 'Профілактика системи',
      description: 'Перевірка та налаштування всіх систем консолі'
    },
    {
      icon: Gamepad2,
      title: 'Ремонт геймпадів',
      description: 'Заміна стіків, кнопок, акумуляторів'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <Helmet>
        <title>Чистка та обслуговування ігрових консолей в Одесі | CIMM Computers</title>
        <meta name="description" content="Професійна чистка PlayStation, Xbox, Nintendo в Одесі. Заміна термопасти, усунення перегріву. PS5 - 1800 грн, PS4 - 700 грн. ☎ +38 097 417 8788" />
        <meta name="keywords" content="чистка PlayStation Одеса, чистка Xbox Одеса, чистка PS5, чистка PS4, ремонт консолей Одеса, заміна термопасти консоль" />
      </Helmet>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Обслуговування <span className="neon-text">ігрових консолей</span>
            </h1>
            <p className="text-xl text-gray-400">
              PlayStation • Xbox • Nintendo Switch
            </p>
          </div>

          {/* Services */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="glass-card p-6 hover:scale-105 transition-transform duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl flex items-center justify-center mb-4">
                    <IconComponent className="w-7 h-7 text-orange-500 icon-glow" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </div>
              );
            })}
          </div>

          {/* Prices */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              <span className="neon-text">Ціни</span> на обслуговування
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {consolePrices.map((item, index) => (
                <div key={index} className="glass-card p-6 hover:border-orange-500/50 transition-all duration-300">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white">{item.console}</h3>
                    <span className="text-2xl font-bold text-orange-500">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Clean */}
          <div className="glass-card p-8 mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              Навіщо потрібна <span className="neon-text">чистка консолі</span>?
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-3">Ознаки забруднення:</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">•</span>
                    <span>Консоль сильно гуде або шумить</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">•</span>
                    <span>Перегрівається під час гри</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">•</span>
                    <span>Раптово вимикається</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">•</span>
                    <span>Падає FPS у іграх</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">•</span>
                    <span>Повітря з консолі виходить гаряче</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-3">Що входить у чистку:</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span>Повний розбір консолі</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span>Чистка від пилу всіх компонентів</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span>Заміна термопасти на процесорі</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span>Чистка системи охолодження</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span>Тестування після обслуговування</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span>Гарантія на роботу</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="text-center glass-card p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              Готові відновити продуктивність вашої консолі?
            </h2>
            <p className="text-gray-300 mb-6">
              Зателефонуйте нам або приходьте в сервіс для безкоштовної діагностики
            </p>
            <a 
              href="tel:+380974178788"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,140,0,0.5)]"
            >
              <Gamepad2 className="w-5 h-5" />
              +38 097 417 8788
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ConsoleCleaningPage;
