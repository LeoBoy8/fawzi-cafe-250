import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    home: 'Home',
    about: 'About',
    menu: 'Menu',
    gallery: 'Gallery',
    contact: 'Contact',

    heroTitle: 'Where Coffee Becomes Craft',
    heroSubtitle: 'Specialty coffee roasted with intention, served with care',
    exploreMenu: 'Our Menu',
    visitUs: 'Find Us',

    aboutTitle: 'Our Story',
    aboutSubtitle: 'ROOTED IN TRADITION',
    aboutText1: 'What began as a single espresso machine and a dream has grown into a sanctuary for coffee lovers. We source single-origin beans from Ethiopia, Colombia, and Guatemala, roasting them in small batches to preserve their unique character.',
    aboutText2: 'Every cup we serve is a conversation between the farmer who grew the bean, the roaster who unlocked its potential, and the barista who brings it to your table. This is coffee with purpose.',

    menuTitle: 'The Menu',
    menuSubtitle: 'CRAFTED DAILY',
    espressoDrinks: 'Espresso',
    specialtyCoffee: 'Specialty',
    pastries: 'Pastries',

    espresso: 'Espresso',
    espressoDesc: 'Rich and bold single shot',
    cappuccino: 'Cappuccino',
    cappuccinoDesc: 'Espresso with steamed milk and velvety foam',
    latte: 'Café Latte',
    latteDesc: 'Smooth espresso with steamed milk',
    flatWhite: 'Flat White',
    flatWhiteDesc: 'Velvety microfoam perfection',

    pourOver: 'Pour Over',
    pourOverDesc: 'Single origin, hand-poured with care',
    coldBrew: 'Cold Brew',
    coldBrewDesc: '18-hour steeped, smooth and refreshing',
    nitro: 'Nitro Cold Brew',
    nitroDesc: 'Nitrogen-infused creamy cold brew',
    affogato: 'Affogato',
    affogatoDesc: 'Hot espresso over vanilla gelato',

    croissant: 'Butter Croissant',
    croissantDesc: 'Flaky, golden, baked fresh each morning',
    muffin: 'Blueberry Muffin',
    muffinDesc: 'Bursting with wild blueberries',
    cake: 'Chocolate Fondant',
    cakeDesc: 'Rich, warm-centered chocolate cake',
    tiramisu: 'Tiramisu',
    tiramisuDesc: 'Classic Italian espresso-soaked layers',

    galleryTitle: 'Gallery',
    gallerySubtitle: 'MOMENTS IN THE MAKING',

    contactTitle: 'Visit Us',
    contactSubtitle: 'WE\'D LOVE TO SEE YOU',
    location: 'Location',
    locationAddress: '123 Coffee Street, Downtown',
    hours: 'Hours',
    hoursTime: 'Mon – Fri: 7AM – 8PM\nSat – Sun: 8AM – 9PM',
    phone: 'Phone',
    phoneNumber: '+1 (555) 123-4567',
    email: 'Email',
    emailAddress: 'hello@premiumcafe.com',

    followUs: 'Follow Us',
    allRightsReserved: 'All rights reserved.',
  },
  ar: {
    home: 'الرئيسية',
    about: 'من نحن',
    menu: 'القائمة',
    gallery: 'المعرض',
    contact: 'اتصل بنا',

    heroTitle: 'حيث تصبح القهوة فنّاً',
    heroSubtitle: 'قهوة مختصة محمّصة بعناية، تُقدّم بشغف',
    exploreMenu: 'قائمتنا',
    visitUs: 'موقعنا',

    aboutTitle: 'قصتنا',
    aboutSubtitle: 'متجذرون في التقاليد',
    aboutText1: 'ما بدأ كآلة إسبريسو واحدة وحلم، نما ليصبح ملاذاً لعشاق القهوة. نحصل على حبوب من مصدر واحد من إثيوبيا وكولومبيا وغواتيمالا، ونحمّصها على دفعات صغيرة للحفاظ على طابعها الفريد.',
    aboutText2: 'كل فنجان نقدمه هو حوار بين المزارع الذي زرع الحبة، والمحمّص الذي أطلق إمكاناتها، والباريستا الذي يقدمها لطاولتك. هذه قهوة بهدف.',

    menuTitle: 'القائمة',
    menuSubtitle: 'مُحضّرة يومياً',
    espressoDrinks: 'إسبريسو',
    specialtyCoffee: 'مختصة',
    pastries: 'معجنات',

    espresso: 'إسبريسو',
    espressoDesc: 'جرعة واحدة غنية وجريئة',
    cappuccino: 'كابتشينو',
    cappuccinoDesc: 'إسبريسو مع حليب مبخر ورغوة ناعمة',
    latte: 'كافيه لاتيه',
    latteDesc: 'إسبريسو ناعم مع حليب مبخر',
    flatWhite: 'فلات وايت',
    flatWhiteDesc: 'رغوة ناعمة مثالية',

    pourOver: 'بور أوفر',
    pourOverDesc: 'من مصدر واحد، محضّر يدوياً بعناية',
    coldBrew: 'كولد برو',
    coldBrewDesc: 'منقوع 18 ساعة، ناعم ومنعش',
    nitro: 'نيترو كولد برو',
    nitroDesc: 'كولد برو كريمي بالنيتروجين',
    affogato: 'أفوجاتو',
    affogatoDesc: 'إسبريسو ساخن فوق جيلاتو الفانيليا',

    croissant: 'كرواسون بالزبدة',
    croissantDesc: 'هش وذهبي، مخبوز طازج كل صباح',
    muffin: 'مافن التوت',
    muffinDesc: 'مليء بالتوت البري',
    cake: 'فوندان الشوكولاتة',
    cakeDesc: 'كيك شوكولاتة غني بقلب دافئ',
    tiramisu: 'تيراميسو',
    tiramisuDesc: 'طبقات إيطالية كلاسيكية منقوعة بالإسبريسو',

    galleryTitle: 'المعرض',
    gallerySubtitle: 'لحظات في طور التكوين',

    contactTitle: 'زورنا',
    contactSubtitle: 'يسعدنا رؤيتك',
    location: 'الموقع',
    locationAddress: '١٢٣ شارع القهوة، وسط المدينة',
    hours: 'ساعات العمل',
    hoursTime: 'الإثنين – الجمعة: ٧ صباحاً – ٨ مساءً\nالسبت – الأحد: ٨ صباح��ً – ٩ مساءً',
    phone: 'الهاتف',
    phoneNumber: '+1 (555) 123-4567',
    email: 'البريد الإلكتروني',
    emailAddress: 'hello@premiumcafe.com',

    followUs: 'تابعنا',
    allRightsReserved: 'جميع الحقوق محفوظة.',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      <div dir={language === 'ar' ? 'rtl' : 'ltr'} className={language === 'ar' ? 'font-arabic' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
