import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function Menu() {
  const { t } = useLanguage();

  const menuCategories = [
    {
      title: t('espressoDrinks'),
      items: [
        { name: t('espresso'), description: t('espressoDesc'), price: '$3.50' },
        { name: t('cappuccino'), description: t('cappuccinoDesc'), price: '$4.50' },
        { name: t('latte'), description: t('latteDesc'), price: '$4.75' },
        { name: t('flatWhite'), description: t('flatWhiteDesc'), price: '$4.75' },
      ],
    },
    {
      title: t('specialtyCoffee'),
      items: [
        { name: t('pourOver'), description: t('pourOverDesc'), price: '$5.50' },
        { name: t('coldBrew'), description: t('coldBrewDesc'), price: '$5.00' },
        { name: t('nitro'), description: t('nitroDesc'), price: '$6.00' },
        { name: t('affogato'), description: t('affogatoDesc'), price: '$6.50' },
      ],
    },
    {
      title: t('pastries'),
      items: [
        { name: t('croissant'), description: t('croissantDesc'), price: '$4.00' },
        { name: t('muffin'), description: t('muffinDesc'), price: '$3.50' },
        { name: t('cake'), description: t('cakeDesc'), price: '$5.50' },
        { name: t('tiramisu'), description: t('tiramisuDesc'), price: '$6.00' },
      ],
    },
  ];

  return (
    <section id="menu" className="py-24 bg-[#F0EBE1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#2D6A4F] font-medium mb-3 text-xs tracking-[0.3em] uppercase">
            {t('menuSubtitle')}
          </p>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#1A1714]">
            {t('menuTitle')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#1B4332] mb-6 pb-4 border-b border-[#E8E2D6]">
                {category.title}
              </h3>
              <div className="space-y-5">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: categoryIndex * 0.1 + itemIndex * 0.05,
                    }}
                    className="group"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-medium text-[#1A1714] group-hover:text-[#2D6A4F] transition-colors">
                        {item.name}
                      </h4>
                      <span className="text-[#1B4332] font-semibold text-sm ml-4 rtl:mr-4 rtl:ml-0 flex-shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-[#6B635A]">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#6B635A] text-sm italic">
            {useLanguage().language === 'en'
              ? '* All prices are subject to change. Ask about seasonal specials!'
              : '* جميع الأسعار قابلة للتغيير. اسأل عن العروض الموسمية!'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
