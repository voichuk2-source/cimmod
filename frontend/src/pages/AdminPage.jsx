import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const AdminPage = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [loading, setLoading] = useState(false);
  
  // Login state
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  // Services state
  const [services, setServices] = useState([]);
  
  // Prices state
  const [prices, setPrices] = useState([]);
  
  // Social links state
  const [socialLinks, setSocialLinks] = useState({
    instagram: '',
    telegram: '',
    tiktok: ''
  });

  // Page content state
  const [pageContent, setPageContent] = useState({
    page: 'home',
    content: {
      heroTitle: '',
      heroSubtitle: '',
      aboutText: ''
    }
  });

  // Calculator data state
  const [calculatorData, setCalculatorData] = useState({
    phone: null,
    laptop: null,
    laptop_cleaning: null
  });

  // Dynamic services state
  const [dynamicServices, setDynamicServices] = useState([]);
  const [editingDynamicService, setEditingDynamicService] = useState(null);
  const [isCreatingService, setIsCreatingService] = useState(false);
  const [serviceForm, setServiceForm] = useState({
    icon: 'HardDrive',
    title: '',
    description: '',
    heroImage: '',
    features: [''],
    subCategories: [],
    content: {}
  });
  const [uploadingImage, setUploadingImage] = useState(false);

  // Carousel state
  const [carousel, setCarousel] = useState([]);
  
  // Gallery state
  const [gallery, setGallery] = useState([]);

  // Analytics state
  const [analytics, setAnalytics] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [analyticsDays, setAnalyticsDays] = useState(30);

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAuthenticated(true);
      setActiveTab('services');
      loadAllData(token);
    }
  }, []);

  const loadAllData = async (token) => {
    try {
      // Load services
      const servicesRes = await fetch(`${API_URL}/api/services`);
      if (servicesRes.ok) {
        const servicesData = await servicesRes.json();
        setServices(servicesData);
      }

      // Load prices
      const pricesRes = await fetch(`${API_URL}/api/prices`);
      if (pricesRes.ok) {
        const pricesData = await pricesRes.json();
        setPrices(pricesData);
      }

      // Load social links
      const socialRes = await fetch(`${API_URL}/api/social-links`);
      if (socialRes.ok) {
        const socialData = await socialRes.json();
        setSocialLinks(socialData);
      }

      // Load calculator data
      const calcRes = await fetch(`${API_URL}/api/admin/calculator-data`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (calcRes.ok) {
        const calcData = await calcRes.json();
        setCalculatorData(calcData);
      }

      // Load carousel
      const carouselRes = await fetch(`${API_URL}/api/carousel`);
      if (carouselRes.ok) {
        const carouselData = await carouselRes.json();
        setCarousel(carouselData.length > 0 ? carouselData : []);
      }

      // Load gallery
      const galleryRes = await fetch(`${API_URL}/api/gallery`);
      if (galleryRes.ok) {
        const galleryData = await galleryRes.json();
        setGallery(galleryData.length > 0 ? galleryData : []);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('adminToken', data.token);
        setIsAuthenticated(true);
        setActiveTab('services');
        toast.success('Успешный вход!');
        loadAllData(data.token);
      } else {
        toast.error('Неверные учетные данные');
      }
    } catch (error) {
      toast.error('Ошибка входа');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    setActiveTab('login');
    toast.success('Вы вышли из системы');
  };

  const handleUpdateServices = async () => {
    setLoading(true);
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch(`${API_URL}/api/admin/services`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(services)
      });

      if (response.ok) {
        toast.success('Услуги обновлены!');
      } else {
        toast.error('Ошибка обновления услуг');
      }
    } catch (error) {
      toast.error('Ошибка обновления услуг');
      console.error('Error updating services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePrices = async () => {
    setLoading(true);
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch(`${API_URL}/api/admin/prices`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(prices)
      });

      if (response.ok) {
        toast.success('Цены обновлены!');
      } else {
        toast.error('Ошибка обновления цен');
      }
    } catch (error) {
      toast.error('Ошибка обновления цен');
      console.error('Error updating prices:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateSocialLinks = async () => {
    setLoading(true);
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch(`${API_URL}/api/admin/social-links`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(socialLinks)
      });

      if (response.ok) {
        toast.success('Социальные ссылки обновлены!');
      } else {
        toast.error('Ошибка обновления ссылок');
      }
    } catch (error) {
      toast.error('Ошибка обновления ссылок');
      console.error('Error updating social links:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePageContent = async () => {
    setLoading(true);
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch(`${API_URL}/api/admin/page-content`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(pageContent)
      });

      if (response.ok) {
        toast.success('Контент страницы обновлен!');
      } else {
        toast.error('Ошибка обновления контента');
      }
    } catch (error) {
      toast.error('Ошибка обновления контента');
      console.error('Error updating page content:', error);
    } finally {
      setLoading(false);
    }
  };

  const addService = () => {
    const newId = services.length > 0 ? Math.max(...services.map(s => s.id)) + 1 : 1;
    setServices([...services, {
      id: newId,
      icon: '🔧',
      title: 'Новая услуга',
      description: 'Описание услуги',
      features: ['Особенность 1', 'Особенность 2'],
      link: '',
      image: ''
    }]);
  };

  const handleImageUpload = async (file, index) => {
    const token = localStorage.getItem('adminToken');
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_URL}/api/admin/upload-image`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        const imageUrl = `${API_URL}${data.url}`;
        updateService(index, 'image', imageUrl);
        toast.success('Изображение загружено!');
      } else {
        toast.error('Ошибка загрузки изображения');
      }
    } catch (error) {
      toast.error('Ошибка загрузки изображения');
      console.error('Error uploading image:', error);
    }
  };

  const updateService = (index, field, value) => {
    const updated = [...services];
    updated[index][field] = value;
    setServices(updated);
  };

  const deleteService = (index) => {
    const updated = services.filter((_, i) => i !== index);
    setServices(updated);
  };

  const addPrice = () => {
    const newId = prices.length > 0 ? Math.max(...prices.map(p => p.id)) + 1 : 1;
    setPrices([...prices, {
      id: newId,
      service: 'Новая услуга',
      price: '0 грн'
    }]);
  };

  const updatePrice = (index, field, value) => {
    const updated = [...prices];
    updated[index][field] = value;
    setPrices(updated);
  };

  const deletePrice = (index) => {
    const updated = prices.filter((_, i) => i !== index);
    setPrices(updated);
  };

  // Carousel functions
  const addCarouselSlide = () => {
    const newId = carousel.length > 0 ? Math.max(...carousel.map(s => s.id)) + 1 : 1;
    setCarousel([...carousel, {
      id: newId,
      title: 'Новий слайд',
      description: 'Опис слайду',
      image: '',
      link: '#',
      buttonText: 'Детальніше'
    }]);
  };

  const updateCarouselSlide = (index, field, value) => {
    const updated = [...carousel];
    updated[index][field] = value;
    setCarousel(updated);
  };

  const deleteCarouselSlide = (index) => {
    setCarousel(carousel.filter((_, i) => i !== index));
  };

  const handleUpdateCarousel = async () => {
    setLoading(true);
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch(`${API_URL}/api/admin/carousel`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(carousel)
      });

      if (response.ok) {
        toast.success('Карусель оновлено!');
      } else {
        toast.error('Помилка оновлення карусель');
      }
    } catch (error) {
      toast.error('Помилка оновлення карусель');
      console.error('Error updating carousel:', error);
    } finally {
      setLoading(false);
    }
  };

  // Gallery functions
  const addGalleryImage = () => {
    const newId = gallery.length > 0 ? Math.max(...gallery.map(i => i.id)) + 1 : 1;
    setGallery([...gallery, {
      id: newId,
      url: '',
      title: 'Нове зображення',
      category: 'work',
      link: ''
    }]);
  };

  const updateGalleryImage = (index, field, value) => {
    const updated = [...gallery];
    updated[index][field] = value;
    setGallery(updated);
  };

  const deleteGalleryImage = (index) => {
    setGallery(gallery.filter((_, i) => i !== index));
  };

  const handleUpdateGallery = async () => {
    setLoading(true);
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch(`${API_URL}/api/admin/gallery`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(gallery)
      });

      if (response.ok) {
        toast.success('Галерею оновлено!');
      } else {
        toast.error('Помилка оновлення галереї');
      }
    } catch (error) {
      toast.error('Помилка оновлення галереї');
      console.error('Error updating gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  // Analytics functions
  const loadAnalytics = async () => {
    setAnalyticsLoading(true);
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch(`${API_URL}/api/admin/analytics/stats?days=${analyticsDays}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAnalytics(data);
      } else {
        toast.error('Помилка завантаження аналітики');
      }
    } catch (error) {
      toast.error('Помилка завантаження аналітики');
      console.error('Error loading analytics:', error);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 w-full max-w-md border border-white/20">
          <h1 className="text-3xl font-bold text-white mb-6 text-center">
            Админ панель CIMM
          </h1>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Логин
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Введите логин"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Пароль
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Введите пароль"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50"
            >
              {loading ? 'Вход...' : 'Войти'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">Панель управления CIMM</h1>
              <p className="text-gray-300 mt-1">Управление контентом сайта</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/')}
                className="px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all"
              >
                На сайт
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
              >
                Выйти
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 mb-6">
          <div className="flex gap-2 p-2 overflow-x-auto">
            {['services', 'prices', 'carousel', 'gallery', 'analytics', 'calculator', 'social', 'content'].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  if (tab === 'analytics' && !analytics) {
                    loadAnalytics();
                  }
                }}
                className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:bg-white/10'
                }`}
              >
                {tab === 'services' && 'Услуги'}
                {tab === 'prices' && 'Цены'}
                {tab === 'carousel' && 'Карусель'}
                {tab === 'gallery' && 'Галерея'}
                {tab === 'analytics' && 'Аналітика'}
                {tab === 'calculator' && 'Калькулятор'}
                {tab === 'social' && 'Соц. сети'}
                {tab === 'content' && 'Контент'}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          {/* Services Tab */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Управление услугами</h2>
                <button
                  onClick={addService}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
                >
                  + Добавить услугу
                </button>
              </div>

              <div className="space-y-4">
                {services.map((service, index) => (
                  <div key={service.id} className="bg-white/5 p-4 rounded-lg border border-white/10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">Иконка</label>
                        <input
                          type="text"
                          value={service.icon}
                          onChange={(e) => updateService(index, 'icon', e.target.value)}
                          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">Название</label>
                        <input
                          type="text"
                          value={service.title}
                          onChange={(e) => updateService(index, 'title', e.target.value)}
                          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-200 mb-2">Описание</label>
                      <textarea
                        value={service.description}
                        onChange={(e) => updateService(index, 'description', e.target.value)}
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                        rows="3"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">Ссылка на страницу</label>
                        <input
                          type="text"
                          value={service.link || ''}
                          onChange={(e) => updateService(index, 'link', e.target.value)}
                          placeholder="/laptops или /phones"
                          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500"
                        />
                        <p className="text-xs text-gray-400 mt-1">Куда ведет кнопка услуги (например: /laptops, /phones)</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">URL изображения</label>
                        <input
                          type="text"
                          value={service.image || ''}
                          onChange={(e) => updateService(index, 'image', e.target.value)}
                          placeholder="https://... или оставьте пустым"
                          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500"
                        />
                        <p className="text-xs text-gray-400 mt-1">Или загрузите изображение ниже</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-200 mb-2">Загрузить изображение</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleImageUpload(e.target.files[0], index);
                          }
                        }}
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-orange-500 file:text-white hover:file:bg-orange-600"
                      />
                      {service.image && (
                        <div className="mt-2">
                          <img src={service.image} alt="Preview" className="h-20 w-20 object-cover rounded-lg" />
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => deleteService(index)}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleUpdateServices}
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50"
              >
                {loading ? 'Сохранение...' : 'Сохранить услуги'}
              </button>
            </div>
          )}

          {/* Prices Tab */}
          {activeTab === 'prices' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Управление ценами</h2>
                <button
                  onClick={addPrice}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
                >
                  + Добавить цену
                </button>
              </div>

              <div className="space-y-4">
                {prices.map((price, index) => (
                  <div key={price.id} className="bg-white/5 p-4 rounded-lg border border-white/10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">Услуга</label>
                        <input
                          type="text"
                          value={price.service}
                          onChange={(e) => updatePrice(index, 'service', e.target.value)}
                          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                        />
                      </div>
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <label className="block text-sm font-medium text-gray-200 mb-2">Цена</label>
                          <input
                            type="text"
                            value={price.price}
                            onChange={(e) => updatePrice(index, 'price', e.target.value)}
                            className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                          />
                        </div>
                        <div className="flex items-end">
                          <button
                            onClick={() => deletePrice(index)}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                          >
                            Удалить
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleUpdatePrices}
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50"
              >
                {loading ? 'Сохранение...' : 'Сохранить цены'}
              </button>
            </div>
          )}

          {/* Carousel Tab */}
          {activeTab === 'carousel' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Управление каруселью</h2>
                <button
                  onClick={addCarouselSlide}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
                >
                  + Добавить слайд
                </button>
              </div>

              <div className="space-y-4">
                {carousel.map((slide, index) => (
                  <div key={slide.id} className="bg-white/5 p-4 rounded-lg border border-white/10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">Заголовок</label>
                        <input
                          type="text"
                          value={slide.title}
                          onChange={(e) => updateCarouselSlide(index, 'title', e.target.value)}
                          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">Ссылка</label>
                        <input
                          type="text"
                          value={slide.link}
                          onChange={(e) => updateCarouselSlide(index, 'link', e.target.value)}
                          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-200 mb-2">Описание</label>
                      <textarea
                        value={slide.description}
                        onChange={(e) => updateCarouselSlide(index, 'description', e.target.value)}
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                        rows="2"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">URL изображения</label>
                        <input
                          type="text"
                          value={slide.image}
                          onChange={(e) => updateCarouselSlide(index, 'image', e.target.value)}
                          placeholder="https://..."
                          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">Текст кнопки</label>
                        <input
                          type="text"
                          value={slide.buttonText}
                          onChange={(e) => updateCarouselSlide(index, 'buttonText', e.target.value)}
                          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                        />
                      </div>
                    </div>
                    {slide.image && (
                      <div className="mb-4">
                        <img src={slide.image} alt="Preview" className="h-32 w-auto object-cover rounded-lg" />
                      </div>
                    )}
                    <div className="flex justify-end">
                      <button
                        onClick={() => deleteCarouselSlide(index)}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleUpdateCarousel}
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50"
              >
                {loading ? 'Сохранение...' : 'Сохранить карусель'}
              </button>
            </div>
          )}

          {/* Gallery Tab */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Управление галереей</h2>
                <button
                  onClick={addGalleryImage}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
                >
                  + Добавить изображение
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gallery.map((image, index) => (
                  <div key={image.id} className="bg-white/5 p-4 rounded-lg border border-white/10">
                    <div className="mb-3">
                      <label className="block text-sm font-medium text-gray-200 mb-2">Название</label>
                      <input
                        type="text"
                        value={image.title || ''}
                        onChange={(e) => updateGalleryImage(index, 'title', e.target.value)}
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="block text-sm font-medium text-gray-200 mb-2">URL изображения</label>
                      <input
                        type="text"
                        value={image.url}
                        onChange={(e) => updateGalleryImage(index, 'url', e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="block text-sm font-medium text-gray-200 mb-2">Ссылка при клике (опционально)</label>
                      <input
                        type="text"
                        value={image.link || ''}
                        onChange={(e) => updateGalleryImage(index, 'link', e.target.value)}
                        placeholder="/laptops или https://..."
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm"
                      />
                    </div>
                    {image.url && (
                      <div className="mb-3">
                        <img src={image.url} alt="Preview" className="w-full h-32 object-cover rounded-lg" />
                      </div>
                    )}
                    <button
                      onClick={() => deleteGalleryImage(index)}
                      className="w-full px-3 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition-all"
                    >
                      Удалить
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={handleUpdateGallery}
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50"
              >
                {loading ? 'Сохранение...' : 'Сохранить галерею'}
              </button>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Статистика відвідувань</h2>
                <div className="flex gap-2">
                  <select
                    value={analyticsDays}
                    onChange={(e) => setAnalyticsDays(Number(e.target.value))}
                    className="px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                  >
                    <option value={7}>7 днів</option>
                    <option value={30}>30 днів</option>
                    <option value={90}>90 днів</option>
                  </select>
                  <button
                    onClick={loadAnalytics}
                    disabled={analyticsLoading}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all disabled:opacity-50"
                  >
                    {analyticsLoading ? 'Завантаження...' : 'Оновити'}
                  </button>
                </div>
              </div>

              {analytics && (
                <>
                  {/* Total Visits */}
                  <div className="bg-gradient-to-r from-orange-500/20 to-orange-600/20 p-6 rounded-xl border border-orange-500/30">
                    <h3 className="text-lg text-gray-300 mb-2">Всього відвідувань</h3>
                    <p className="text-5xl font-bold text-orange-500">{analytics.total_visits}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Top Pages */}
                    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                      <h3 className="text-xl font-bold text-white mb-4">Популярні сторінки</h3>
                      <div className="space-y-3">
                        {analytics.top_pages.map((item, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="text-gray-300">{item.page}</span>
                            <span className="text-orange-500 font-semibold">{item.visits}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Top Referrers */}
                    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                      <h3 className="text-xl font-bold text-white mb-4">Звідки приходять</h3>
                      <div className="space-y-3">
                        {analytics.top_referrers.map((item, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="text-gray-300">{item.source}</span>
                            <span className="text-orange-500 font-semibold">{item.visits}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Top Cities */}
                  {analytics.top_cities.length > 0 && (
                    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                      <h3 className="text-xl font-bold text-white mb-4">Міста відвідувачів</h3>
                      <div className="grid md:grid-cols-3 gap-4">
                        {analytics.top_cities.map((item, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="text-gray-300">{item.city}</span>
                            <span className="text-orange-500 font-semibold">{item.visits}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Daily Visits Chart */}
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h3 className="text-xl font-bold text-white mb-4">Відвідування по днях</h3>
                    <div className="space-y-2">
                      {analytics.daily_visits.slice(-14).map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <span className="text-gray-400 text-sm w-24">{item.date}</span>
                          <div className="flex-1 bg-white/10 rounded-full h-6 relative">
                            <div 
                              className="bg-orange-500 h-full rounded-full transition-all"
                              style={{width: `${(item.visits / Math.max(...analytics.daily_visits.map(d => d.visits))) * 100}%`}}
                            />
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-white font-semibold">
                              {item.visits}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {!analytics && !analyticsLoading && (
                <div className="text-center text-gray-400 py-12">
                  <p>Натисніть "Оновити" щоб завантажити статистику</p>
                </div>
              )}
            </div>
          )}

          {/* Calculator Tab */}
          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Управление данными калькулятора</h2>
              
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-3">Калькулятор ремонта телефонов</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Для управления данными калькулятора телефонов, пожалуйста, отредактируйте файл <code className="bg-black/30 px-2 py-1 rounded">frontend/src/mock.js</code>
                </p>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="text-yellow-300 text-sm">
                    <strong>Структура данных для двойных цен:</strong><br/>
                    • Для "Заміна екрану" и "Заміна батареї" используется формат: <code>{'{ original: 7500, copy: 3750 }'}</code><br/>
                    • Для остальных услуг используется просто число: <code>2500</code><br/>
                    • Цена "копии" обычно составляет 50% от оригинальной
                  </p>
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-3">Калькулятор ремонта ноутбуков</h3>
                <p className="text-gray-400 text-sm">
                  Данные калькулятора ноутбуков также находятся в файле <code className="bg-black/30 px-2 py-1 rounded">frontend/src/mock.js</code>
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-3">Калькулятор чистки ноутбуков</h3>
                <p className="text-gray-400 text-sm">
                  Данные калькулятора чистки ноутбуков также находятся в файле <code className="bg-black/30 px-2 py-1 rounded">frontend/src/mock.js</code>
                </p>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-blue-300 text-sm">
                  <strong>💡 Совет:</strong> После редактирования файла mock.js, сохраните изменения и перезагрузите страницу. Изменения применятся автоматически.
                </p>
              </div>
            </div>
          )}

          {/* Social Links Tab */}
          {activeTab === 'social' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Социальные сети</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Instagram</label>
                  <input
                    type="text"
                    value={socialLinks.instagram}
                    onChange={(e) => setSocialLinks({...socialLinks, instagram: e.target.value})}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                    placeholder="https://www.instagram.com/..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Telegram</label>
                  <input
                    type="text"
                    value={socialLinks.telegram}
                    onChange={(e) => setSocialLinks({...socialLinks, telegram: e.target.value})}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                    placeholder="https://t.me/..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">TikTok</label>
                  <input
                    type="text"
                    value={socialLinks.tiktok}
                    onChange={(e) => setSocialLinks({...socialLinks, tiktok: e.target.value})}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                    placeholder="https://www.tiktok.com/@..."
                  />
                </div>
              </div>

              <button
                onClick={handleUpdateSocialLinks}
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50"
              >
                {loading ? 'Сохранение...' : 'Сохранить ссылки'}
              </button>
            </div>
          )}

          {/* Content Tab */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Контент страниц</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Страница</label>
                  <select
                    value={pageContent.page}
                    onChange={(e) => setPageContent({...pageContent, page: e.target.value})}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                  >
                    <option value="home">Главная</option>
                    <option value="phones">Телефоны</option>
                    <option value="laptops">Ноутбуки</option>
                    <option value="contacts">Контакты</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Заголовок Hero</label>
                  <input
                    type="text"
                    value={pageContent.content.heroTitle || ''}
                    onChange={(e) => setPageContent({
                      ...pageContent,
                      content: {...pageContent.content, heroTitle: e.target.value}
                    })}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Подзаголовок</label>
                  <input
                    type="text"
                    value={pageContent.content.heroSubtitle || ''}
                    onChange={(e) => setPageContent({
                      ...pageContent,
                      content: {...pageContent.content, heroSubtitle: e.target.value}
                    })}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Текст "О нас"</label>
                  <textarea
                    value={pageContent.content.aboutText || ''}
                    onChange={(e) => setPageContent({
                      ...pageContent,
                      content: {...pageContent.content, aboutText: e.target.value}
                    })}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white"
                    rows="5"
                  />
                </div>
              </div>

              <button
                onClick={handleUpdatePageContent}
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50"
              >
                {loading ? 'Сохранение...' : 'Сохранить контент'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
