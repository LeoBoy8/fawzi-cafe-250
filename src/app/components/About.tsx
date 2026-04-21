import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#2D6A4F] font-medium mb-3 text-xs tracking-[0.3em] uppercase">
            {t('aboutSubtitle')}
          </p>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#1A1714]">
            {t('aboutTitle')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-[#6B635A] text-lg leading-relaxed">
              {t('aboutText1')}
            </p>
            <p className="text-[#6B635A] text-lg leading-relaxed">
              {t('aboutText2')}
            </p>
            <div className="flex gap-12 pt-4">
              <div>
                <div className="font-['Playfair_Display'] text-3xl font-bold text-[#1B4332]">8+</div>
                <div className="text-sm text-[#6B635A] mt-1">{useLanguage().language === 'en' ? 'Years of Craft' : 'سنوات من الحرفية'}</div>
              </div>
              <div>
                <div className="font-['Playfair_Display'] text-3xl font-bold text-[#1B4332]">12</div>
                <div className="text-sm text-[#6B635A] mt-1">{useLanguage().language === 'en' ? 'Origin Countries' : 'دولة مصدر'}</div>
              </div>
              <div>
                <div className="font-['Playfair_Display'] text-3xl font-bold text-[#1B4332]">3</div>
                <div className="text-sm text-[#6B635A] mt-1">{useLanguage().language === 'en' ? 'Master Roasters' : 'محمّص خبير'}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80"
                alt="Coffee preparation"
                className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 rtl:-right-6 rtl:left-auto w-32 h-32 bg-[#1B4332] rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="font-['Playfair_Display'] text-2xl font-bold text-white">Est.</div>
                <div className="text-white/80 text-sm">2016</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
