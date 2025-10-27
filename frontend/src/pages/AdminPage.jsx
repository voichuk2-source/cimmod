import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Eye, EyeOff, LogOut } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

const AdminPage = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [phoneData, setPhoneData] = useState('');
  const [laptopData, setLaptopData] = useState('');
  const [cleaningData, setCleaningData] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      setIsAuthenticated(true);
      loadData(token);
    }
  }, []);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('admin_token', data.token);
        setIsAuthenticated(true);
        toast.success('Успішний вхід!');
        loadData(data.token);
      } else {
        toast.error('Невірний пароль');
      }
    } catch (error) {
      toast.error('Помилка підключення');
    }
    setLoading(false);
  };

  const loadData = async (token) => {
    try {
      const response = await fetch(`${API_URL}/admin/calculator-data`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setPhoneData(JSON.stringify(data.phone || {}, null, 2));
        setLaptopData(JSON.stringify(data.laptop || {}, null, 2));
        setCleaningData(JSON.stringify(data.laptop_cleaning || {}, null, 2));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleSave = async (type, data) => {
    const token = localStorage.getItem('admin_token');
    setLoading(true);
    
    try {
      const parsedData = JSON.parse(data);
      const response = await fetch(`${API_URL}/admin/calculator-data`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ type, data: parsedData })
      });
      
      if (response.ok) {
        toast.success(`Дані ${type} збережено!`);
      } else {
        toast.error('Помилка збереження');
      }
    } catch (error) {
      toast.error('Невірний JSON формат');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setIsAuthenticated(false);
    setPassword('');
    navigate('/');
  };

  if (!isAuthenticated) {
    return (
      <div className="homepage">
        <header className="cyber-header fixed top-0 left-0 right-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="text-2xl font-bold neon-text">CIMM</div>
              <div className="text-sm text-gray-400 hidden md:block">Адмін панель</div>
            </Link>
          </div>
        </header>

        <section className="pt-32 pb-20 px-4 dark-section min-h-screen flex items-center justify-center">
          <div className="glass-card p-8 max-w-md w-full">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Вхід в адмін панель</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Пароль</label>
                <div className="relative">
                  <Input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                    placeholder="Введіть пароль"
                    className="bg-gray-900 border-orange-500/30 text-white pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-orange-500"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <Button
                onClick={handleLogin}
                disabled={loading || !password}
                className="w-full futuristic-btn bg-orange-500 hover:bg-orange-600 text-white border-0"
                size="lg"
              >
                {loading ? 'Завантаження...' : 'Увійти'}
              </Button>
              <Link to="/" className="block text-center text-gray-400 hover:text-orange-500 transition-colors">
                Повернутися на головну
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="homepage">
      <header className="cyber-header fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="text-2xl font-bold neon-text">CIMM</div>
            <div className="text-sm text-gray-400 hidden md:block">Адмін панель</div>
          </Link>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="neon-border border-orange-500 text-orange-500 hover:bg-orange-500/10 bg-transparent"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Вийти
          </Button>
        </div>
      </header>

      <section className="pt-32 pb-20 px-4 dark-section min-h-screen">
        <div className="container mx-auto max-w-6xl relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-orange-500 mb-8 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Повернутися на головну
          </Link>

          <h1 className="text-4xl font-bold text-white mb-8">
            Редагування даних <span className="neon-text">калькуляторів</span>
          </h1>

          <div className="space-y-8">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Дані телефонів</h2>
                <Button
                  onClick={() => handleSave('phone', phoneData)}
                  disabled={loading}
                  className="futuristic-btn bg-orange-500 hover:bg-orange-600 text-white border-0"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Зберегти
                </Button>
              </div>
              <Textarea
                value={phoneData}
                onChange={(e) => setPhoneData(e.target.value)}
                rows={15}
                className="bg-gray-900 border-orange-500/30 text-white font-mono text-sm"
                placeholder="JSON дані телефонів"
              />
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Дані ноутбуків</h2>
                <Button
                  onClick={() => handleSave('laptop', laptopData)}
                  disabled={loading}
                  className="futuristic-btn bg-orange-500 hover:bg-orange-600 text-white border-0"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Зберегти
                </Button>
              </div>
              <Textarea
                value={laptopData}
                onChange={(e) => setLaptopData(e.target.value)}
                rows={15}
                className="bg-gray-900 border-orange-500/30 text-white font-mono text-sm"
                placeholder="JSON дані ноутбуків"
              />
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Дані чистки</h2>
                <Button
                  onClick={() => handleSave('laptop-cleaning', cleaningData)}
                  disabled={loading}
                  className="futuristic-btn bg-orange-500 hover:bg-orange-600 text-white border-0"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Зберегти
                </Button>
              </div>
              <Textarea
                value={cleaningData}
                onChange={(e) => setCleaningData(e.target.value)}
                rows={15}
                className="bg-gray-900 border-orange-500/30 text-white font-mono text-sm"
                placeholder="JSON дані чистки"
              />
            </div>
          </div>

          <div className="mt-8 p-4 bg-gray-900/30 rounded-lg border border-orange-500/20">
            <p className="text-gray-400 text-sm">
              <span className="text-orange-500 font-semibold">Увага:</span> Редагуйте JSON обережно. 
              Невірний формат може призвести до помилок калькулятора. 
              Після збереження дані автоматично оновляться на сайті.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminPage;