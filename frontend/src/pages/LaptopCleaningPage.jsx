import React, { useState } from 'react';
import { Calculator, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { laptopCleaningData } from '../mock';

const LaptopCleaningPage = () => {
  const [laptopType, setLaptopType] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [calculatedPrice, setCalculatedPrice] = useState(null);

  const brands = laptopType === 'gaming' ? Object.keys(laptopCleaningData.gaming) : [];
  const models = laptopType === 'gaming' && selectedBrand ? laptopCleaningData.gaming[selectedBrand] : [];

  const handleCalculate = () => {
    if (laptopType === 'regular') {
      setCalculatedPrice(laptopCleaningData.regular);
    } else if (laptopType === 'gaming' && selectedBrand && selectedModel) {
      const price = laptopCleaningData.gaming[selectedBrand].find(m => m.model === selectedModel)?.price;
      setCalculatedPrice(price);
    }
  };

  const handleReset = () => {
    setLaptopType('');
    setSelectedBrand('');
    setSelectedModel('');
    setCalculatedPrice(null);
  };

  return (
    <div className="homepage">
      {/* Header */}
      <header className="cyber-header fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="text-2xl font-bold neon-text">CIMM</div>
            <div className="text-sm text-gray-400 hidden md:block">Комп'ютери та Ремонт</div>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-300 hover:text-orange-500 transition-all duration-300">Головна</Link>
            <Link to="/phones" className="text-gray-300 hover:text-orange-500 transition-all duration-300">Телефони</Link>
            <Link to="/laptops" className="text-gray-300 hover:text-orange-500 transition-all duration-300">Ноутбуки</Link>
            <Link to="/laptop-cleaning" className="text-orange-500">Чистка</Link>
          </nav>
          <a href="tel:+380974178788" className="neon-text font-semibold hover:drop-shadow-[0_0_15px_rgba(255,140,0,0.8)] transition-all duration-300">
            +38 097 417 8788
          </a>
        </div>
      </header>

      {/* Main Content */}
      <section className="pt-32 pb-20 px-4 dark-section min-h-screen">
        <div className="container mx-auto max-w-4xl relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-orange-500 mb-8 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Повернутися на головну
          </Link>

          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Калькулятор <span className="neon-text">чистки</span> ноутбуків
            </h1>
            <p className="text-xl text-gray-400">
              Розрахуйте орієнтовну вартість чистки вашого ноутбука
            </p>
          </div>

          <div className="glass-card p-8">
            <div className="grid gap-6 mb-8">
              {/* Laptop Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Тип ноутбука
                </label>
                <Select value={laptopType} onValueChange={(value) => {
                  setLaptopType(value);
                  setSelectedBrand('');
                  setSelectedModel('');
                  setCalculatedPrice(null);
                }}>
                  <SelectTrigger className="bg-gray-900 border-orange-500/30 text-white">
                    <SelectValue placeholder="Оберіть тип ноутбука" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-orange-500/30">
                    <SelectItem value="regular" className="text-white hover:bg-orange-500/20">
                      Звичайний ноутбук
                    </SelectItem>
                    <SelectItem value="gaming" className="text-white hover:bg-orange-500/20">
                      Ігровий ноутбук
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Gaming Laptop Brand Selection */}
              {laptopType === 'gaming' && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Виробник
                  </label>
                  <Select value={selectedBrand} onValueChange={(value) => {
                    setSelectedBrand(value);
                    setSelectedModel('');
                    setCalculatedPrice(null);
                  }}>
                    <SelectTrigger className="bg-gray-900 border-orange-500/30 text-white">
                      <SelectValue placeholder="Оберіть виробника" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border-orange-500/30">
                      {brands.map((brand) => (
                        <SelectItem key={brand} value={brand} className="text-white hover:bg-orange-500/20">
                          {brand}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Gaming Laptop Model Selection */}
              {laptopType === 'gaming' && selectedBrand && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Модель
                  </label>
                  <Select 
                    value={selectedModel} 
                    onValueChange={(value) => {
                      setSelectedModel(value);
                      setCalculatedPrice(null);
                    }}
                  >
                    <SelectTrigger className="bg-gray-900 border-orange-500/30 text-white">
                      <SelectValue placeholder="Оберіть модель" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border-orange-500/30 max-h-[300px]">
                      {models.map((item) => (
                        <SelectItem key={item.model} value={item.model} className="text-white hover:bg-orange-500/20">
                          {item.model}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {/* Calculate Button */}
            <div className="flex gap-4">
              <Button
                onClick={handleCalculate}
                disabled={!laptopType || (laptopType === 'gaming' && (!selectedBrand || !selectedModel))}
                className="flex-1 futuristic-btn bg-orange-500 hover:bg-orange-600 text-white border-0 disabled:opacity-50"
                size="lg"
              >
                <Calculator className="w-5 h-5 mr-2" />
                Розрахувати вартість
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="neon-border border-orange-500 text-orange-500 hover:bg-orange-500/10 bg-transparent"
                size="lg"
              >
                Скинути
              </Button>
            </div>

            {/* Price Display */}
            {calculatedPrice && (
              <div className="mt-8 p-6 bg-gray-900/50 rounded-xl border border-orange-500/30 animate-fade-in-up">
                <div className="text-center">
                  <p className="text-gray-300 text-lg mb-2">Орієнтовна вартість чистки:</p>
                  <p className="text-5xl font-bold neon-text">{calculatedPrice} грн</p>
                  <p className="text-gray-400 text-sm mt-4">
                    * Включає чистку від пилу, заміну термопасти та профілактику системи охолодження
                  </p>
                </div>
              </div>
            )}

            {/* Info Block */}
            <div className="mt-6 p-4 bg-gray-900/30 rounded-lg border border-orange-500/20">
              <p className="text-gray-400 text-sm text-center">
                <span className="text-orange-500 font-semibold">Увага:</span> Вказані ціни є орієнтовними.
                Остаточна вартість може змінитися в залежності від ступеня забруднення та стану системи охолодження.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LaptopCleaningPage;