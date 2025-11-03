export const mockServices = [
  {
    id: 1,
    icon: 'Laptop',
    title: 'Ремонт ноутбуків',
    description: 'Діагностика, ремонт материнських плат, заміна екранів, клавіатур, жорстких дисків',
    features: ['Безкоштовна діагностика', 'Гарантія на роботу', 'Ремонт від 1 години']
  },
  {
    id: 2,
    icon: 'WashingMachine',
    title: 'Чистка ноутбуків',
    description: 'Професійна чистка від пилу, заміна термопасти, профілактика системи охолодження',
    features: ['Зниження температури', 'Усунення шуму', 'Швидкість як нова']
  },
  {
    id: 3,
    icon: 'Smartphone',
    title: 'Ремонт телефонів',
    description: 'Заміна екранів, батарей, камер, ремонт плат, відновлення після води',
    features: ['Оригінальні деталі', 'Ремонт за 30-60 хв', 'Гарантія якості']
  },
  {
    id: 4,
    icon: 'Tablet',
    title: 'Ремонт планшетів',
    description: 'Заміна дисплеїв, акумуляторів, роз\'ємів, ремонт програмних проблем',
    features: ['Всі бренди', 'Якісні комплектуючі', 'Доступні ціни']
  },
  {
    id: 5,
    icon: 'Gamepad2',
    title: 'Обслуговування ігрових консолей',
    description: 'PlayStation, Xbox, Nintendo - чистка, ремонт, заміна термопасти, профілактика',
    features: ['Усунення перегріву', 'Тиха робота', 'Продовження терміну служби']
  },
  {
    id: 6,
    icon: 'HardDrive',
    title: 'Оновлення та модернізація',
    description: 'Збільшення оперативної пам\'яті, встановлення SSD, оновлення системи',
    features: ['Підвищення швидкості', 'Консультація експерта', 'Встановлення ПЗ']
  },
  {
    id: 7,
    icon: 'HardDrive',
    title: 'Збірка комп\'ютерів',
    description: 'Індивідуальна збірка ПК під ваші потреби: ігрові, робочі, мультимедійні',
    features: ['Підбір комплектуючих', 'Оптимальні ціни', 'Гарантія на збірку']
  },
  {
    id: 8,
    icon: 'HardDrive',
    title: 'Ремонт зарядних станцій',
    description: 'Діагностика та ремонт зарядних пристроїв для ноутбуків, телефонів, планшетів',
    features: ['Швидка діагностика', 'Якісний ремонт', 'Доступні ціни']
  }
];

export const mockPrices = [
  { id: 1, service: 'Діагностика (всі пристрої)', price: 'Безкоштовно' },
  { id: 2, service: 'Чистка ноутбука від пилу', price: 'від 400 грн' },
  { id: 3, service: 'Заміна термопасти', price: 'від 300 грн' },
  { id: 4, service: 'Заміна екрану ноутбука', price: 'від 1500 грн' },
  { id: 5, service: 'Ремонт материнської плати', price: 'від 800 грн' },
  { id: 6, service: 'Заміна клавіатури', price: 'від 600 грн' },
  { id: 7, service: 'Заміна акумулятора ноутбука', price: 'від 1200 грн' },
  { id: 8, service: 'Встановлення SSD', price: 'від 500 грн' },
  { id: 9, service: 'Заміна екрану телефону', price: 'від 800 грн' },
  { id: 10, service: 'Заміна батареї телефону', price: 'від 400 грн' },
  { id: 11, service: 'Ремонт після попадання води', price: 'від 600 грн' },
  { id: 12, service: 'Чистка ігрової приставки', price: 'від 500 грн' },
  { id: 13, service: 'Збірка ігрового ПК', price: 'від 1500 грн' },
  { id: 14, service: 'Збірка офісного ПК', price: 'від 800 грн' },
  { id: 15, service: 'Ремонт зарядного пристрою', price: 'від 300 грн' },
  { id: 16, service: 'Прискорення ноутбука (SSD+RAM)', price: 'від 1000 грн' }
];

export const mockTestimonials = [
  {
    id: 1,
    name: 'Олександр М.',
    rating: 5,
    text: 'Відмінний сервіс! Відремонтували ноутбук за 2 години. Майстри професіонали своєї справи. Ціни адекватні, робота якісна.',
    service: 'Ремонт ноутбука'
  },
  {
    id: 2,
    name: 'Марина К.',
    rating: 5,
    text: 'Дуже задоволена! Замінили екран на iPhone швидко і якісно. Дали гарантію. Рекомендую!',
    service: 'Заміна екрану телефону'
  },
  {
    id: 3,
    name: 'Дмитро П.',
    rating: 5,
    text: 'Почистили PlayStation 5 - тепер працює тихо і не перегрівається. Майстри знають свою справу, все пояснили і показали.',
    service: 'Чистка PS5'
  },
  {
    id: 4,
    name: 'Анна В.',
    rating: 5,
    text: 'Звернулася з проблемою води в телефоні. Відновили за день! Дякую за професіоналізм!',
    service: 'Ремонт після води'
  },
  {
    id: 5,
    name: 'Сергій Л.',
    rating: 5,
    text: 'Встановили SSD замість HDD - ноутбук летає! Ціна відмінна, робота швидка. Рекомендую всім!',
    service: 'Встановлення SSD'
  },
  {
    id: 6,
    name: 'Ірина Т.',
    rating: 5,
    text: 'Чудовий сервіс! Почистили ноутбук, тепер не гріється і працює тихо. Дякую!',
    service: 'Чистка ноутбука'
  }
];

export const mockGallery = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800',
    alt: 'Ремонт ноутбука',
    category: 'laptop'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800',
    alt: 'Майстерня',
    category: 'workshop'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800',
    alt: 'Ремонт телефону',
    category: 'phone'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1530893609608-32a9af3aa95c?w=800',
    alt: 'Інструменти',
    category: 'tools'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800',
    alt: 'Робочий процес',
    category: 'work'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800',
    alt: 'Чистка консолі',
    category: 'console'
  }
];

export const mockBookings = [];

// Laptop repair calculator data
export const laptopRepairData = {
  Apple: {
    models: ['MacBook Pro 16" M3', 'MacBook Pro 14" M3', 'MacBook Air M2', 'MacBook Air M1', 'MacBook Pro 16" Intel', 'MacBook Pro 13" Intel'],
    repairs: {
      'Заміна екрану': { 'MacBook Pro 16" M3': 15000, 'MacBook Pro 14" M3': 12000, 'MacBook Air M2': 8000, 'MacBook Air M1': 7000, 'MacBook Pro 16" Intel': 10000, 'MacBook Pro 13" Intel': 8000 },
      'Заміна батареї': { 'MacBook Pro 16" M3': 4500, 'MacBook Pro 14" M3': 4000, 'MacBook Air M2': 3000, 'MacBook Air M1': 2800, 'MacBook Pro 16" Intel': 3500, 'MacBook Pro 13" Intel': 3000 },
      'Заміна клавіатури': { 'MacBook Pro 16" M3': 5000, 'MacBook Pro 14" M3': 4500, 'MacBook Air M2': 3500, 'MacBook Air M1': 3200, 'MacBook Pro 16" Intel': 4000, 'MacBook Pro 13" Intel': 3500 },
      'Ремонт материнської плати': { 'MacBook Pro 16" M3': 8000, 'MacBook Pro 14" M3': 7000, 'MacBook Air M2': 5000, 'MacBook Air M1': 4500, 'MacBook Pro 16" Intel': 6000, 'MacBook Pro 13" Intel': 5000 },
      'Заміна SSD': { 'MacBook Pro 16" M3': 6000, 'MacBook Pro 14" M3': 5500, 'MacBook Air M2': 4000, 'MacBook Air M1': 3500, 'MacBook Pro 16" Intel': 4500, 'MacBook Pro 13" Intel': 4000 },
      'Ремонт після води': { 'MacBook Pro 16" M3': 5000, 'MacBook Pro 14" M3': 4500, 'MacBook Air M2': 3500, 'MacBook Air M1': 3000, 'MacBook Pro 16" Intel': 4000, 'MacBook Pro 13" Intel': 3500 }
    }
  },
  Dell: {
    models: ['XPS 15', 'XPS 13', 'Inspiron 15', 'Inspiron 14', 'Latitude 5540', 'Latitude 3520'],
    repairs: {
      'Заміна екрану': { 'XPS 15': 8000, 'XPS 13': 7000, 'Inspiron 15': 4000, 'Inspiron 14': 3500, 'Latitude 5540': 5000, 'Latitude 3520': 4000 },
      'Заміна батареї': { 'XPS 15': 2500, 'XPS 13': 2200, 'Inspiron 15': 1500, 'Inspiron 14': 1300, 'Latitude 5540': 1800, 'Latitude 3520': 1500 },
      'Заміна клавіатури': { 'XPS 15': 2000, 'XPS 13': 1800, 'Inspiron 15': 1200, 'Inspiron 14': 1000, 'Latitude 5540': 1400, 'Latitude 3520': 1200 },
      'Ремонт материнської плати': { 'XPS 15': 6000, 'XPS 13': 5500, 'Inspiron 15': 3500, 'Inspiron 14': 3000, 'Latitude 5540': 4000, 'Latitude 3520': 3500 },
      'Заміна SSD': { 'XPS 15': 3000, 'XPS 13': 2800, 'Inspiron 15': 2000, 'Inspiron 14': 1800, 'Latitude 5540': 2200, 'Latitude 3520': 2000 },
      'Ремонт після води': { 'XPS 15': 4000, 'XPS 13': 3500, 'Inspiron 15': 2500, 'Inspiron 14': 2200, 'Latitude 5540': 3000, 'Latitude 3520': 2500 }
    }
  },
  HP: {
    models: ['Pavilion 15', 'Pavilion 14', 'ProBook 450', 'EliteBook 840', 'Envy 13', 'Omen 16'],
    repairs: {
      'Заміна екрану': { 'Pavilion 15': 4000, 'Pavilion 14': 3500, 'ProBook 450': 4500, 'EliteBook 840': 6000, 'Envy 13': 5000, 'Omen 16': 7000 },
      'Заміна батареї': { 'Pavilion 15': 1500, 'Pavilion 14': 1300, 'ProBook 450': 1600, 'EliteBook 840': 2000, 'Envy 13': 1800, 'Omen 16': 2200 },
      'Заміна клавіатури': { 'Pavilion 15': 1200, 'Pavilion 14': 1000, 'ProBook 450': 1300, 'EliteBook 840': 1600, 'Envy 13': 1400, 'Omen 16': 1800 },
      'Ремонт материнської плати': { 'Pavilion 15': 3500, 'Pavilion 14': 3000, 'ProBook 450': 4000, 'EliteBook 840': 5000, 'Envy 13': 4500, 'Omen 16': 6000 },
      'Заміна SSD': { 'Pavilion 15': 2000, 'Pavilion 14': 1800, 'ProBook 450': 2200, 'EliteBook 840': 2800, 'Envy 13': 2500, 'Omen 16': 3000 },
      'Ремонт після води': { 'Pavilion 15': 2500, 'Pavilion 14': 2200, 'ProBook 450': 3000, 'EliteBook 840': 3500, 'Envy 13': 3200, 'Omen 16': 4000 }
    }
  },
  Lenovo: {
    models: ['ThinkPad X1 Carbon', 'ThinkPad T14', 'IdeaPad 3', 'IdeaPad 5', 'Legion 5', 'Legion 7'],
    repairs: {
      'Заміна екрану': { 'ThinkPad X1 Carbon': 7000, 'ThinkPad T14': 5000, 'IdeaPad 3': 3000, 'IdeaPad 5': 3500, 'Legion 5': 6000, 'Legion 7': 8000 },
      'Заміна батареї': { 'ThinkPad X1 Carbon': 2200, 'ThinkPad T14': 1800, 'IdeaPad 3': 1200, 'IdeaPad 5': 1400, 'Legion 5': 2000, 'Legion 7': 2500 },
      'Заміна клавіатури': { 'ThinkPad X1 Carbon': 1800, 'ThinkPad T14': 1500, 'IdeaPad 3': 1000, 'IdeaPad 5': 1200, 'Legion 5': 1600, 'Legion 7': 2000 },
      'Ремонт материнської плати': { 'ThinkPad X1 Carbon': 5500, 'ThinkPad T14': 4500, 'IdeaPad 3': 2800, 'IdeaPad 5': 3200, 'Legion 5': 5000, 'Legion 7': 6500 },
      'Заміна SSD': { 'ThinkPad X1 Carbon': 2800, 'ThinkPad T14': 2200, 'IdeaPad 3': 1600, 'IdeaPad 5': 1800, 'Legion 5': 2500, 'Legion 7': 3200 },
      'Ремонт після води': { 'ThinkPad X1 Carbon': 3500, 'ThinkPad T14': 3000, 'IdeaPad 3': 2000, 'IdeaPad 5': 2300, 'Legion 5': 3200, 'Legion 7': 4000 }
    }
  }
};

// Laptop cleaning calculator data
export const laptopCleaningData = {
  regular: 400,
  gaming: {
    ASUS: [
      { model: 'ROG Strix G15', price: 600 },
      { model: 'ROG Strix G16', price: 650 },
      { model: 'ROG Zephyrus G14', price: 650 },
      { model: 'ROG Zephyrus G16', price: 700 },
      { model: 'TUF Gaming F15', price: 550 },
      { model: 'TUF Gaming A15', price: 550 }
    ],
    MSI: [
      { model: 'GE76 Raider', price: 700 },
      { model: 'GP66 Leopard', price: 600 },
      { model: 'Katana GF66', price: 550 },
      { model: 'Stealth 15M', price: 650 },
      { model: 'Pulse GL66', price: 600 }
    ],
    Acer: [
      { model: 'Predator Helios 300', price: 600 },
      { model: 'Predator Triton 500', price: 700 },
      { model: 'Nitro 5', price: 500 },
      { model: 'Nitro 7', price: 550 }
    ],
    Lenovo: [
      { model: 'Legion 5', price: 600 },
      { model: 'Legion 5 Pro', price: 650 },
      { model: 'Legion 7', price: 700 },
      { model: 'IdeaPad Gaming 3', price: 500 }
    ],
    HP: [
      { model: 'Omen 15', price: 600 },
      { model: 'Omen 16', price: 650 },
      { model: 'Omen 17', price: 700 },
      { model: 'Victus 15', price: 550 },
      { model: 'Victus 16', price: 600 }
    ],
    Dell: [
      { model: 'Alienware m15 R7', price: 750 },
      { model: 'Alienware x15 R2', price: 800 },
      { model: 'G15 Gaming', price: 600 },
      { model: 'G16 Gaming', price: 650 }
    ]
  }
};

// Phone repair calculator data
export const phoneRepairData = {
  Apple: {
    models: ['iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15', 'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14', 'iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13', 'iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12', 'iPhone 11 Pro Max', 'iPhone 11 Pro', 'iPhone 11', 'iPhone XS Max', 'iPhone XS', 'iPhone XR', 'iPhone X', 'iPhone 8 Plus', 'iPhone 8', 'iPhone 7 Plus', 'iPhone 7'],
    repairs: {
      'Заміна екрану': { 'iPhone 15 Pro Max': { original: 7500, copy: 3750 }, 'iPhone 15 Pro': { original: 7000, copy: 3500 }, 'iPhone 15': { original: 6000, copy: 3000 }, 'iPhone 14 Pro Max': { original: 6500, copy: 3250 }, 'iPhone 14 Pro': { original: 6000, copy: 3000 }, 'iPhone 14': { original: 5500, copy: 2750 }, 'iPhone 13 Pro Max': { original: 5500, copy: 2750 }, 'iPhone 13 Pro': { original: 5000, copy: 2500 }, 'iPhone 13': { original: 4500, copy: 2250 }, 'iPhone 12 Pro Max': { original: 4800, copy: 2400 }, 'iPhone 12 Pro': { original: 4500, copy: 2250 }, 'iPhone 12': { original: 4000, copy: 2000 }, 'iPhone 11 Pro Max': { original: 3800, copy: 1900 }, 'iPhone 11 Pro': { original: 3500, copy: 1750 }, 'iPhone 11': { original: 3200, copy: 1600 }, 'iPhone XS Max': { original: 3200, copy: 1600 }, 'iPhone XS': { original: 3000, copy: 1500 }, 'iPhone XR': { original: 2800, copy: 1400 }, 'iPhone X': { original: 2800, copy: 1400 }, 'iPhone 8 Plus': { original: 2200, copy: 1100 }, 'iPhone 8': { original: 2000, copy: 1000 }, 'iPhone 7 Plus': { original: 1800, copy: 900 }, 'iPhone 7': { original: 1600, copy: 800 } },
      'Заміна батареї': { 'iPhone 15 Pro Max': { original: 1500, copy: 750 }, 'iPhone 15 Pro': { original: 1400, copy: 700 }, 'iPhone 15': { original: 1300, copy: 650 }, 'iPhone 14 Pro Max': { original: 1300, copy: 650 }, 'iPhone 14 Pro': { original: 1200, copy: 600 }, 'iPhone 14': { original: 1100, copy: 550 }, 'iPhone 13 Pro Max': { original: 1100, copy: 550 }, 'iPhone 13 Pro': { original: 1000, copy: 500 }, 'iPhone 13': { original: 900, copy: 450 }, 'iPhone 12 Pro Max': { original: 1000, copy: 500 }, 'iPhone 12 Pro': { original: 950, copy: 475 }, 'iPhone 12': { original: 900, copy: 450 }, 'iPhone 11 Pro Max': { original: 850, copy: 425 }, 'iPhone 11 Pro': { original: 800, copy: 400 }, 'iPhone 11': { original: 750, copy: 375 }, 'iPhone XS Max': { original: 800, copy: 400 }, 'iPhone XS': { original: 750, copy: 375 }, 'iPhone XR': { original: 700, copy: 350 }, 'iPhone X': { original: 700, copy: 350 }, 'iPhone 8 Plus': { original: 650, copy: 325 }, 'iPhone 8': { original: 600, copy: 300 }, 'iPhone 7 Plus': { original: 550, copy: 275 }, 'iPhone 7': { original: 500, copy: 250 } },
      'Заміна камери': { 'iPhone 15 Pro Max': 2500, 'iPhone 15 Pro': 2300, 'iPhone 15': 2000, 'iPhone 14 Pro Max': 2200, 'iPhone 14 Pro': 2000, 'iPhone 14': 1800, 'iPhone 13 Pro Max': 1800, 'iPhone 13 Pro': 1600, 'iPhone 13': 1400, 'iPhone 12 Pro Max': 1600, 'iPhone 12 Pro': 1500, 'iPhone 12': 1300, 'iPhone 11 Pro Max': 1400, 'iPhone 11 Pro': 1300, 'iPhone 11': 1200, 'iPhone XS Max': 1200, 'iPhone XS': 1100, 'iPhone XR': 1000, 'iPhone X': 1000, 'iPhone 8 Plus': 900, 'iPhone 8': 850, 'iPhone 7 Plus': 800, 'iPhone 7': 750 },
      'Ремонт після води': { 'iPhone 15 Pro Max': 1500, 'iPhone 15 Pro': 1400, 'iPhone 15': 1300, 'iPhone 14 Pro Max': 1300, 'iPhone 14 Pro': 1200, 'iPhone 14': 1100, 'iPhone 13 Pro Max': 1100, 'iPhone 13 Pro': 1000, 'iPhone 13': 900, 'iPhone 12 Pro Max': 1000, 'iPhone 12 Pro': 950, 'iPhone 12': 900, 'iPhone 11 Pro Max': 850, 'iPhone 11 Pro': 800, 'iPhone 11': 750, 'iPhone XS Max': 800, 'iPhone XS': 750, 'iPhone XR': 700, 'iPhone X': 700, 'iPhone 8 Plus': 650, 'iPhone 8': 600, 'iPhone 7 Plus': 550, 'iPhone 7': 500 },
      'Ремонт плати': { 'iPhone 15 Pro Max': 2500, 'iPhone 15 Pro': 2300, 'iPhone 15': 2000, 'iPhone 14 Pro Max': 2200, 'iPhone 14 Pro': 2000, 'iPhone 14': 1800, 'iPhone 13 Pro Max': 1800, 'iPhone 13 Pro': 1600, 'iPhone 13': 1400, 'iPhone 12 Pro Max': 1600, 'iPhone 12 Pro': 1500, 'iPhone 12': 1300, 'iPhone 11 Pro Max': 1400, 'iPhone 11 Pro': 1300, 'iPhone 11': 1200, 'iPhone XS Max': 1200, 'iPhone XS': 1100, 'iPhone XR': 1000, 'iPhone X': 1000, 'iPhone 8 Plus': 900, 'iPhone 8': 850, 'iPhone 7 Plus': 800, 'iPhone 7': 750 },
      'Заміна роз\'єму зарядки': { 'iPhone 15 Pro Max': 900, 'iPhone 15 Pro': 850, 'iPhone 15': 800, 'iPhone 14 Pro Max': 850, 'iPhone 14 Pro': 800, 'iPhone 14': 750, 'iPhone 13 Pro Max': 750, 'iPhone 13 Pro': 700, 'iPhone 13': 650, 'iPhone 12 Pro Max': 700, 'iPhone 12 Pro': 680, 'iPhone 12': 650, 'iPhone 11 Pro Max': 650, 'iPhone 11 Pro': 620, 'iPhone 11': 600, 'iPhone XS Max': 600, 'iPhone XS': 580, 'iPhone XR': 550, 'iPhone X': 550, 'iPhone 8 Plus': 500, 'iPhone 8': 480, 'iPhone 7 Plus': 450, 'iPhone 7': 400 }
    }
  },
  Samsung: {
    models: ['Galaxy S24 Ultra', 'Galaxy S24+', 'Galaxy S24', 'Galaxy S23 Ultra', 'Galaxy S23+', 'Galaxy S23', 'Galaxy S22 Ultra', 'Galaxy S22+', 'Galaxy S22', 'Galaxy S21 Ultra', 'Galaxy S21+', 'Galaxy S21', 'Galaxy S20 Ultra', 'Galaxy S20+', 'Galaxy S20', 'Galaxy Note 20 Ultra', 'Galaxy Note 20', 'Galaxy A54', 'Galaxy A53', 'Galaxy A52', 'Galaxy A34', 'Galaxy A33'],
    repairs: {
      'Заміна екрану': { 'Galaxy S24 Ultra': { original: 6000, copy: 3000 }, 'Galaxy S24+': { original: 5500, copy: 2750 }, 'Galaxy S24': { original: 5000, copy: 2500 }, 'Galaxy S23 Ultra': { original: 5500, copy: 2750 }, 'Galaxy S23+': { original: 5000, copy: 2500 }, 'Galaxy S23': { original: 4500, copy: 2250 }, 'Galaxy S22 Ultra': { original: 4800, copy: 2400 }, 'Galaxy S22+': { original: 4500, copy: 2250 }, 'Galaxy S22': { original: 4000, copy: 2000 }, 'Galaxy S21 Ultra': { original: 4200, copy: 2100 }, 'Galaxy S21+': { original: 3800, copy: 1900 }, 'Galaxy S21': { original: 3500, copy: 1750 }, 'Galaxy S20 Ultra': { original: 3800, copy: 1900 }, 'Galaxy S20+': { original: 3500, copy: 1750 }, 'Galaxy S20': { original: 3200, copy: 1600 }, 'Galaxy Note 20 Ultra': { original: 3800, copy: 1900 }, 'Galaxy Note 20': { original: 3500, copy: 1750 }, 'Galaxy A54': { original: 2500, copy: 1250 }, 'Galaxy A53': { original: 2300, copy: 1150 }, 'Galaxy A52': { original: 2200, copy: 1100 }, 'Galaxy A34': { original: 2000, copy: 1000 }, 'Galaxy A33': { original: 1900, copy: 950 } },
      'Заміна батареї': { 'Galaxy S24 Ultra': { original: 1200, copy: 600 }, 'Galaxy S24+': { original: 1100, copy: 550 }, 'Galaxy S24': { original: 1000, copy: 500 }, 'Galaxy S23 Ultra': { original: 1100, copy: 550 }, 'Galaxy S23+': { original: 1000, copy: 500 }, 'Galaxy S23': { original: 900, copy: 450 }, 'Galaxy S22 Ultra': { original: 1000, copy: 500 }, 'Galaxy S22+': { original: 950, copy: 475 }, 'Galaxy S22': { original: 900, copy: 450 }, 'Galaxy S21 Ultra': { original: 950, copy: 475 }, 'Galaxy S21+': { original: 900, copy: 450 }, 'Galaxy S21': { original: 850, copy: 425 }, 'Galaxy S20 Ultra': { original: 900, copy: 450 }, 'Galaxy S20+': { original: 850, copy: 425 }, 'Galaxy S20': { original: 800, copy: 400 }, 'Galaxy Note 20 Ultra': { original: 900, copy: 450 }, 'Galaxy Note 20': { original: 850, copy: 425 }, 'Galaxy A54': { original: 700, copy: 350 }, 'Galaxy A53': { original: 650, copy: 325 }, 'Galaxy A52': { original: 600, copy: 300 }, 'Galaxy A34': { original: 550, copy: 275 }, 'Galaxy A33': { original: 500, copy: 250 } },
      'Заміна камери': { 'Galaxy S24 Ultra': 2200, 'Galaxy S24+': 2000, 'Galaxy S24': 1800, 'Galaxy S23 Ultra': 2000, 'Galaxy S23+': 1800, 'Galaxy S23': 1600, 'Galaxy S22 Ultra': 1800, 'Galaxy S22+': 1600, 'Galaxy S22': 1400, 'Galaxy S21 Ultra': 1600, 'Galaxy S21+': 1400, 'Galaxy S21': 1200, 'Galaxy S20 Ultra': 1400, 'Galaxy S20+': 1200, 'Galaxy S20': 1100, 'Galaxy Note 20 Ultra': 1400, 'Galaxy Note 20': 1200, 'Galaxy A54': 900, 'Galaxy A53': 850, 'Galaxy A52': 800, 'Galaxy A34': 750, 'Galaxy A33': 700 },
      'Ремонт після води': { 'Galaxy S24 Ultra': 1200, 'Galaxy S24+': 1100, 'Galaxy S24': 1000, 'Galaxy S23 Ultra': 1100, 'Galaxy S23+': 1000, 'Galaxy S23': 900, 'Galaxy S22 Ultra': 1000, 'Galaxy S22+': 950, 'Galaxy S22': 900, 'Galaxy S21 Ultra': 950, 'Galaxy S21+': 900, 'Galaxy S21': 850, 'Galaxy S20 Ultra': 900, 'Galaxy S20+': 850, 'Galaxy S20': 800, 'Galaxy Note 20 Ultra': 900, 'Galaxy Note 20': 850, 'Galaxy A54': 700, 'Galaxy A53': 650, 'Galaxy A52': 600, 'Galaxy A34': 550, 'Galaxy A33': 500 },
      'Ремонт плати': { 'Galaxy S24 Ultra': 2000, 'Galaxy S24+': 1800, 'Galaxy S24': 1600, 'Galaxy S23 Ultra': 1800, 'Galaxy S23+': 1600, 'Galaxy S23': 1400, 'Galaxy S22 Ultra': 1600, 'Galaxy S22+': 1500, 'Galaxy S22': 1300, 'Galaxy S21 Ultra': 1400, 'Galaxy S21+': 1300, 'Galaxy S21': 1200, 'Galaxy S20 Ultra': 1300, 'Galaxy S20+': 1200, 'Galaxy S20': 1100, 'Galaxy Note 20 Ultra': 1300, 'Galaxy Note 20': 1200, 'Galaxy A54': 900, 'Galaxy A53': 850, 'Galaxy A52': 800, 'Galaxy A34': 750, 'Galaxy A33': 700 },
      'Заміна роз\'єму зарядки': { 'Galaxy S24 Ultra': 800, 'Galaxy S24+': 750, 'Galaxy S24': 700, 'Galaxy S23 Ultra': 750, 'Galaxy S23+': 700, 'Galaxy S23': 650, 'Galaxy S22 Ultra': 700, 'Galaxy S22+': 680, 'Galaxy S22': 650, 'Galaxy S21 Ultra': 680, 'Galaxy S21+': 650, 'Galaxy S21': 600, 'Galaxy S20 Ultra': 650, 'Galaxy S20+': 620, 'Galaxy S20': 600, 'Galaxy Note 20 Ultra': 650, 'Galaxy Note 20': 620, 'Galaxy A54': 500, 'Galaxy A53': 480, 'Galaxy A52': 450, 'Galaxy A34': 420, 'Galaxy A33': 400 }
    }
  },
  Xiaomi: {
    models: ['Xiaomi 14 Ultra', 'Xiaomi 14 Pro', 'Xiaomi 14', 'Xiaomi 13 Ultra', 'Xiaomi 13 Pro', 'Xiaomi 13', 'Xiaomi 12 Pro', 'Xiaomi 12', 'Xiaomi 11', 'Redmi Note 13 Pro', 'Redmi Note 13', 'Redmi Note 12 Pro', 'Redmi Note 12', 'Redmi Note 11', 'Poco X6 Pro', 'Poco X6', 'Poco F5'],
    repairs: {
      'Заміна екрану': { 'Xiaomi 14 Ultra': { original: 4500, copy: 2250 }, 'Xiaomi 14 Pro': { original: 4200, copy: 2100 }, 'Xiaomi 14': { original: 3800, copy: 1900 }, 'Xiaomi 13 Ultra': { original: 4200, copy: 2100 }, 'Xiaomi 13 Pro': { original: 3800, copy: 1900 }, 'Xiaomi 13': { original: 3500, copy: 1750 }, 'Xiaomi 12 Pro': { original: 3500, copy: 1750 }, 'Xiaomi 12': { original: 3200, copy: 1600 }, 'Xiaomi 11': { original: 3000, copy: 1500 }, 'Redmi Note 13 Pro': { original: 2200, copy: 1100 }, 'Redmi Note 13': { original: 1900, copy: 950 }, 'Redmi Note 12 Pro': { original: 2000, copy: 1000 }, 'Redmi Note 12': { original: 1700, copy: 850 }, 'Redmi Note 11': { original: 1600, copy: 800 }, 'Poco X6 Pro': { original: 2100, copy: 1050 }, 'Poco X6': { original: 1900, copy: 950 }, 'Poco F5': { original: 2000, copy: 1000 } },
      'Заміна батареї': { 'Xiaomi 14 Ultra': { original: 900, copy: 450 }, 'Xiaomi 14 Pro': { original: 850, copy: 425 }, 'Xiaomi 14': { original: 800, copy: 400 }, 'Xiaomi 13 Ultra': { original: 850, copy: 425 }, 'Xiaomi 13 Pro': { original: 800, copy: 400 }, 'Xiaomi 13': { original: 750, copy: 375 }, 'Xiaomi 12 Pro': { original: 750, copy: 375 }, 'Xiaomi 12': { original: 700, copy: 350 }, 'Xiaomi 11': { original: 650, copy: 325 }, 'Redmi Note 13 Pro': { original: 600, copy: 300 }, 'Redmi Note 13': { original: 550, copy: 275 }, 'Redmi Note 12 Pro': { original: 550, copy: 275 }, 'Redmi Note 12': { original: 500, copy: 250 }, 'Redmi Note 11': { original: 480, copy: 240 }, 'Poco X6 Pro': { original: 580, copy: 290 }, 'Poco X6': { original: 550, copy: 275 }, 'Poco F5': { original: 560, copy: 280 } },
      'Заміна камери': { 'Xiaomi 14 Ultra': 1800, 'Xiaomi 14 Pro': 1600, 'Xiaomi 14': 1400, 'Xiaomi 13 Ultra': 1600, 'Xiaomi 13 Pro': 1400, 'Xiaomi 13': 1200, 'Xiaomi 12 Pro': 1200, 'Xiaomi 12': 1100, 'Xiaomi 11': 1000, 'Redmi Note 13 Pro': 800, 'Redmi Note 13': 700, 'Redmi Note 12 Pro': 750, 'Redmi Note 12': 650, 'Redmi Note 11': 600, 'Poco X6 Pro': 780, 'Poco X6': 700, 'Poco F5': 720 },
      'Ремонт після води': { 'Xiaomi 14 Ultra': 900, 'Xiaomi 14 Pro': 850, 'Xiaomi 14': 800, 'Xiaomi 13 Ultra': 850, 'Xiaomi 13 Pro': 800, 'Xiaomi 13': 750, 'Xiaomi 12 Pro': 750, 'Xiaomi 12': 700, 'Xiaomi 11': 650, 'Redmi Note 13 Pro': 600, 'Redmi Note 13': 550, 'Redmi Note 12 Pro': 550, 'Redmi Note 12': 500, 'Redmi Note 11': 480, 'Poco X6 Pro': 580, 'Poco X6': 550, 'Poco F5': 560 },
      'Ремонт плати': { 'Xiaomi 14 Ultra': 1600, 'Xiaomi 14 Pro': 1500, 'Xiaomi 14': 1400, 'Xiaomi 13 Ultra': 1500, 'Xiaomi 13 Pro': 1400, 'Xiaomi 13': 1300, 'Xiaomi 12 Pro': 1300, 'Xiaomi 12': 1200, 'Xiaomi 11': 1100, 'Redmi Note 13 Pro': 900, 'Redmi Note 13': 800, 'Redmi Note 12 Pro': 850, 'Redmi Note 12': 750, 'Redmi Note 11': 700, 'Poco X6 Pro': 880, 'Poco X6': 800, 'Poco F5': 820 },
      'Заміна роз\'єму зарядки': { 'Xiaomi 14 Ultra': 650, 'Xiaomi 14 Pro': 620, 'Xiaomi 14': 600, 'Xiaomi 13 Ultra': 620, 'Xiaomi 13 Pro': 600, 'Xiaomi 13': 580, 'Xiaomi 12 Pro': 580, 'Xiaomi 12': 550, 'Xiaomi 11': 520, 'Redmi Note 13 Pro': 450, 'Redmi Note 13': 420, 'Redmi Note 12 Pro': 430, 'Redmi Note 12': 400, 'Redmi Note 11': 380, 'Poco X6 Pro': 440, 'Poco X6': 420, 'Poco F5': 430 }
    }
  },
  Huawei: {
    models: ['Huawei P60 Pro', 'Huawei P60', 'Huawei P50 Pro', 'Huawei P50', 'Huawei P40 Pro', 'Huawei P40', 'Huawei Mate 50 Pro', 'Huawei Mate 40 Pro', 'Huawei Nova 11', 'Huawei Nova 10'],
    repairs: {
      'Заміна екрану': { 'Huawei P60 Pro': { original: 4000, copy: 2000 }, 'Huawei P60': { original: 3500, copy: 1750 }, 'Huawei P50 Pro': { original: 3500, copy: 1750 }, 'Huawei P50': { original: 3200, copy: 1600 }, 'Huawei P40 Pro': { original: 3200, copy: 1600 }, 'Huawei P40': { original: 2800, copy: 1400 }, 'Huawei Mate 50 Pro': { original: 3800, copy: 1900 }, 'Huawei Mate 40 Pro': { original: 3500, copy: 1750 }, 'Huawei Nova 11': { original: 2500, copy: 1250 }, 'Huawei Nova 10': { original: 2300, copy: 1150 } },
      'Заміна батареї': { 'Huawei P60 Pro': { original: 850, copy: 425 }, 'Huawei P60': { original: 800, copy: 400 }, 'Huawei P50 Pro': { original: 800, copy: 400 }, 'Huawei P50': { original: 750, copy: 375 }, 'Huawei P40 Pro': { original: 750, copy: 375 }, 'Huawei P40': { original: 700, copy: 350 }, 'Huawei Mate 50 Pro': { original: 820, copy: 410 }, 'Huawei Mate 40 Pro': { original: 800, copy: 400 }, 'Huawei Nova 11': { original: 650, copy: 325 }, 'Huawei Nova 10': { original: 600, copy: 300 } },
      'Заміна камери': { 'Huawei P60 Pro': 1600, 'Huawei P60': 1400, 'Huawei P50 Pro': 1400, 'Huawei P50': 1200, 'Huawei P40 Pro': 1200, 'Huawei P40': 1100, 'Huawei Mate 50 Pro': 1500, 'Huawei Mate 40 Pro': 1400, 'Huawei Nova 11': 900, 'Huawei Nova 10': 850 },
      'Ремонт після води': { 'Huawei P60 Pro': 850, 'Huawei P60': 800, 'Huawei P50 Pro': 800, 'Huawei P50': 750, 'Huawei P40 Pro': 750, 'Huawei P40': 700, 'Huawei Mate 50 Pro': 820, 'Huawei Mate 40 Pro': 800, 'Huawei Nova 11': 650, 'Huawei Nova 10': 600 },
      'Ремонт плати': { 'Huawei P60 Pro': 1500, 'Huawei P60': 1400, 'Huawei P50 Pro': 1400, 'Huawei P50': 1300, 'Huawei P40 Pro': 1300, 'Huawei P40': 1200, 'Huawei Mate 50 Pro': 1450, 'Huawei Mate 40 Pro': 1400, 'Huawei Nova 11': 1000, 'Huawei Nova 10': 950 },
      'Заміна роз\'єму зарядки': { 'Huawei P60 Pro': 600, 'Huawei P60': 580, 'Huawei P50 Pro': 580, 'Huawei P50': 550, 'Huawei P40 Pro': 550, 'Huawei P40': 520, 'Huawei Mate 50 Pro': 590, 'Huawei Mate 40 Pro': 580, 'Huawei Nova 11': 480, 'Huawei Nova 10': 450 }
    }
  }
};


export const mockFAQ = [
  {
    id: 1,
    question: 'Скільки коштує діагностика?',
    answer: 'Діагностика всіх пристроїв у нас абсолютно безкоштовна. Ми визначимо проблему та назвемо точну вартість ремонту без жодних прихованих платежів.'
  },
  {
    id: 2,
    question: 'Скільки часу займає ремонт?',
    answer: 'Більшість ремонтів виконуються за 1-2 години. Складні ремонти (заміна екрану ноутбука, ремонт плати) можуть зайняти від 1 до 3 днів. Після діагностики ми повідомимо точний термін.'
  },
  {
    id: 3,
    question: 'Які гарантії ви надаєте?',
    answer: 'Ми надаємо гарантію на всі виконані роботи та встановлені запчастини. Термін гарантії залежить від типу ремонту та обговорюється індивідуально (зазвичай від 1 до 6 місяців).'
  },
  {
    id: 4,
    question: 'Чи використовуєте ви оригінальні запчастини?',
    answer: 'Так, ми працюємо з оригінальними запчастинами та якісними аналогами від перевірених постачальників. Під час ремонту ви можете обрати тип запчастин залежно від вашого бюджету.'
  },
  {
    id: 5,
    question: 'Що робити, якщо телефон потрапив у воду?',
    answer: 'Негайно вимкніть пристрій і не намагайтесь його заряджати. Чим швидше ви принесете його до нас, тим більше шансів на відновлення. Ми проведемо професійну чистку та відновлення після попадання рідини.'
  },
  {
    id: 6,
    question: 'Чи можна відремонтувати старий ноутбук?',
    answer: 'Так, ми ремонтуємо ноутбуки будь-якого віку. Також можемо запропонувати апгрейд (збільшення RAM, установка SSD), що значно підвищить продуктивність вашого старого ноутбука.'
  },
  {
    id: 7,
    question: 'Як записатися на ремонт?',
    answer: 'Ви можете зателефонувати нам за номером +38 097 417 8788 або заповнити форму запису на сайті. Ми працюємо Пн-Сб з 10:00 до 18:00.'
  },
  {
    id: 8,
    question: 'Чи є у вас запчастини в наявності?',
    answer: 'Більшість популярних запчастин (екрани, батареї, камери) для iPhone, Samsung, Xiaomi та інших популярних моделей є в наявності. Рідкісні деталі можемо замовити протягом 1-2 днів.'
  }
];
