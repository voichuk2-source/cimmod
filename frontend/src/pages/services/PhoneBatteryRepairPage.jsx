import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowLeft, Battery, CheckCircle2, Clock, Shield, Wrench } from 'lucide-react';
import { Button } from '../../components/ui/button';

const PhoneBatteryRepairPage = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Заміна батареї телефону в Одесі - CIMM | iPhone, Samsung</title>
        <meta name="description" content="Заміна акумулятора телефону в Одесі. Оригінальні батареї, швидка заміна 20-30 хв. Ціни від 400 грн. ☎ +38 097 417 8788" />
      </Helmet>

      <header className="cyber-header fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="text-2xl font-bold neon-text">CIMM</div>
            <div className="text-sm text-gray-400 hidden md:block">Комп'ютери та Ремонт</div>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-300 hover:text-orange-500 transition-all duration-300">Головна</Link>
            <Link to="/phones" className="text-orange-500">Телефони</Link>
            <Link to="/laptops" className="text-gray-300 hover:text-orange-500 transition-all duration-300">Ноутбуки</Link>
            <Link to="/contacts" className="text-gray-300 hover:text-orange-500 transition-all duration-300">Контакти</Link>
          </nav>
          <a href="tel:+380974178788" className="neon-text font-semibold hover:drop-shadow-[0_0_15px_rgba(255,140,0,0.8)] transition-all duration-300">
            +38 097 417 8788
          </a>
        </div>
      </header>

      <section className="pt-32 pb-12 px-4 dark-section">
        <div className="container mx-auto max-w-6xl relative z-10">
          <Link to="/phones" className="inline-flex items-center gap-2 text-gray-400 hover:text-orange-500 mb-8 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Повернутися до всіх послуг
          </Link>

          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl flex items-center justify-center">
                <Battery className="w-10 h-10 text-orange-500 icon-glow" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Заміна <span className="neon-text">батареї</span> телефону
            </h1>
            <p className="text-xl text-gray-400">Оригінальні акумулятори з гарантією</p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 dark-section">
        <div className="container mx-auto max-w-6xl relative z-10">
          
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="glass-card p-6 text-center">
              <Clock className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <h3 className="font-bold text-white mb-1">20-30 хв</h3>
              <p className="text-gray-400 text-sm">Швидка заміна</p>
            </div>
            <div className="glass-card p-6 text-center">
              <Shield className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <h3 className="font-bold text-white mb-1">Гарантія</h3>
              <p className="text-gray-400 text-sm">До 6 місяців</p>
            </div>
            <div className="glass-card p-6 text-center">
              <CheckCircle2 className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <h3 className="font-bold text-white mb-1">Оригінал</h3>
              <p className="text-gray-400 text-sm">Якісні батареї</p>
            </div>
            <div className="glass-card p-6 text-center">
              <Wrench className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <h3 className="font-bold text-white mb-1">Перевірка</h3>
              <p className="text-gray-400 text-sm">Ємності батареї</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Коли потрібна заміна батареї?</h2>
              <ul className="space-y-4">
                {[
                  'Телефон швидко розряджається',
                  'Вздута батарея (корпус роздувся)',
                  'Телефон вимикається при 20-30%',
                  'Довго заряджається',
                  'Телефон гріється при зарядці',
                  'Батарея тримає менше дня'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              
              {/* Image */}
              <div className="mt-6 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1525446517618-9a9e5430288b" 
                  alt="Внутрішні компоненти телефону"
                  className="w-full h-48 object-cover"
                />
                <p className="text-xs text-gray-500 mt-2 text-center">Процес заміни батареї</p>
              </div>
            </div>

            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Процес заміни</h2>
              <div className="space-y-4">
                {[
                  { step: '1', text: 'Діагностика', desc: 'Перевіряємо стан батареї' },
                  { step: '2', text: 'Розбирання', desc: 'Акуратно відкриваємо корпус' },
                  { step: '3', text: 'Заміна батареї', desc: 'Встановлюємо нову' },
                  { step: '4', text: 'Калібрування', desc: 'Перевіряємо ємність' },
                  { step: '5', text: 'Тестування', desc: 'Перевіряємо зарядку' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-500 font-bold">{item.step}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{item.text}</p>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Video Placeholder */}
              <div className="mt-6 bg-gray-900/50 rounded-lg p-6 border border-orange-500/20 text-center">
                <p className="text-gray-400 text-sm mb-2">📹 Наші роботи по заміні батарей</p>
                <p className="text-xs text-gray-500">Дивіться процес в <a href="https://www.instagram.com/cimm.od.ua/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">Instagram</a></p>
              </div>
            </div>
          </div>

          {/* Detailed Process */}
          <div className="glass-card p-8 mb-16">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Як ми міняємо батарею</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Battery className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">Перевірка ємності батареї</h3>
                  <p className="text-gray-400">Спочатку ми підключаємо телефон до діагностичного обладнання та перевіряємо реальну ємність батареї, кількість циклів зарядки та її загальний стан. Це допомагає визначити чи дійсно потрібна заміна.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">Акуратне розбирання</h3>
                  <p className="text-gray-400">За допомогою спеціальних інструментів відкриваємо корпус телефону. У сучасних смартфонах батарея приклеєна спеціальним клеєм, тому процес вимагає обережності та досвіду.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">Встановлення нової батареї</h3>
                  <p className="text-gray-400">Встановлюємо нову оригінальну батарею з правильною ємністю. Після установки калібруємо батарею - заряджаємо до 100% та перевіряємо всі показники. Телефон готовий до використання!</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 mb-16">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Орієнтовні ціни</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-900/30 rounded-xl p-6 border border-orange-500/20">
                <h3 className="text-lg font-bold text-white mb-2">iPhone</h3>
                <p className="text-gray-400 text-sm mb-4">iPhone 11-15 series</p>
                <p className="text-3xl font-bold text-orange-500">від 1200 грн</p>
              </div>
              <div className="bg-gray-900/30 rounded-xl p-6 border border-orange-500/20">
                <h3 className="text-lg font-bold text-white mb-2">Samsung</h3>
                <p className="text-gray-400 text-sm mb-4">Galaxy S, A series</p>
                <p className="text-3xl font-bold text-orange-500">від 600 грн</p>
              </div>
              <div className="bg-gray-900/30 rounded-xl p-6 border border-orange-500/20">
                <h3 className="text-lg font-bold text-white mb-2">Xiaomi</h3>
                <p className="text-gray-400 text-sm mb-4">Redmi, Mi series</p>
                <p className="text-3xl font-bold text-orange-500">від 400 грн</p>
              </div>
            </div>
            <p className="text-center text-gray-400 text-sm mt-6">
              * Використовуємо оригінальні батареї. Діагностика безкоштовна.
            </p>
          </div>

          <div className="cta-card p-8 text-center cta-border">
            <h2 className="text-3xl font-bold text-white mb-4">Телефон швидко розряджається?</h2>
            <p className="text-gray-400 mb-6">Замінимо батарею за 20-30 хвилин!</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="tel:+380974178788">
                <Button className="futuristic-btn bg-orange-500 hover:bg-orange-600 text-white border-0" size="lg">
                  Зателефонувати зараз
                </Button>
              </a>
              <Link to="/contacts">
                <Button variant="outline" className="neon-border border-orange-500 text-orange-500 hover:bg-orange-500/10 bg-transparent" size="lg">
                  Де ми знаходимось
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </section>

      <footer className="cyber-footer py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center text-gray-400">
            <p>© 2025 CIMM Computers. Всі права захищені.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PhoneBatteryRepairPage;