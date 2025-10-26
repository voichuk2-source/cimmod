import React, { useState } from 'react';
import { Calculator, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { phoneRepairData } from '../mock';

const PhoneRepairCalculator = () => {
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedRepair, setSelectedRepair] = useState('');
  const [calculatedPrice, setCalculatedPrice] = useState(null);

  const brands = Object.keys(phoneRepairData);
  const models = selectedBrand ? phoneRepairData[selectedBrand].models : [];
  const repairs = selectedBrand ? Object.keys(phoneRepairData[selectedBrand].repairs) : [];

  const handleCalculate = () => {
    if (selectedBrand && selectedModel && selectedRepair) {
      const price = phoneRepairData[selectedBrand].repairs[selectedRepair][selectedModel];
      setCalculatedPrice(price);
    }
  };

  const handleReset = () => {
    setSelectedBrand('');
    setSelectedModel('');
    setSelectedRepair('');
    setCalculatedPrice(null);
  };

  return (
    <section id="calculator" className="py-20 px-4 dark-section">
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Калькулятор <span className="neon-text">ремонту</span> телефонів
          </h2>
          <p className="text-xl text-gray-400">
            Розрахуйте орієнтовну вартість ремонту вашого телефону
          </p>
        </div>

        <div className="glass-card p-8 cyber-border">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Brand Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Виробник
              </label>
              <Select value={selectedBrand} onValueChange={(value) => {
                setSelectedBrand(value);
                setSelectedModel('');
                setSelectedRepair('');
                setCalculatedPrice(null);
              }}>
                <SelectTrigger className="bg-white/5 border-orange-500/30 text-white">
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

            {/* Model Selection */}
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
                disabled={!selectedBrand}
              >
                <SelectTrigger className="bg-white/5 border-orange-500/30 text-white disabled:opacity-50">
                  <SelectValue placeholder="Оберіть модель" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-orange-500/30 max-h-[300px]">
                  {models.map((model) => (
                    <SelectItem key={model} value={model} className="text-white hover:bg-orange-500/20">
                      {model}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Repair Type Selection */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Тип поломки
              </label>
              <Select 
                value={selectedRepair} 
                onValueChange={(value) => {
                  setSelectedRepair(value);
                  setCalculatedPrice(null);
                }}
                disabled={!selectedBrand}
              >
                <SelectTrigger className="bg-white/5 border-orange-500/30 text-white disabled:opacity-50">
                  <SelectValue placeholder="Оберіть тип поломки" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-orange-500/30">
                  {repairs.map((repair) => (
                    <SelectItem key={repair} value={repair} className="text-white hover:bg-orange-500/20">
                      {repair}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Calculate Button */}
          <div className="flex gap-4">
            <Button
              onClick={handleCalculate}
              disabled={!selectedBrand || !selectedModel || !selectedRepair}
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
            <div className="mt-8 p-6 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-xl border border-orange-500/30 animate-fade-in-up">
              <div className="text-center">
                <p className="text-gray-300 text-lg mb-2">Орієнтовна вартість ремонту:</p>
                <p className="text-5xl font-bold neon-text">{calculatedPrice} грн</p>
                <p className="text-gray-400 text-sm mt-4">
                  * Точна вартість визначається після безкоштовної діагностики
                </p>
              </div>
            </div>
          )}

          {/* Info Block */}
          <div className="mt-6 p-4 bg-white/5 rounded-lg border border-orange-500/20">
            <p className="text-gray-400 text-sm text-center">
              <span className="text-orange-500 font-semibold">Увага:</span> Вказані ціни є орієнтовними.
              Остаточна вартість ремонту визначається майстром після діагностики пристрою.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhoneRepairCalculator;