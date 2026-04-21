import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Gallery() {
  const { t } = useLanguage();

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1579265898841-79c7890d69cf?auto=format&fit=crop&w=800&q=80',
      alt: 'Latte Art',
      span: 'md:col-span-2 md:row-span-2',
    },
    {
      src: 'https://images.unsplash.com/photo-1552640958-291d4a2e2ab2?auto=format&fit=crop&w=600&q=80',
      alt: 'Coffee Beans',
      span: '',
    },
    {
      src: 'https://images.unsplash.com/photo-1608552265230-08997ef53e12?auto=format&fit=crop&w=600&q=80',
      alt: 'Coffee Brewing',
      span: '',
    },
    {
      src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
      alt: 'Coffee Cup',
      span: '',
    },
    {
      src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
      alt: 'Cafe Interior',
      span: '',
    },
    {
      src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=80',
      alt: 'Cafe Atmosphere',
      span: 'md:col-span-2',
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#2D6A4F] font-medium mb-3 text-xs tracking-[0.3em] uppercase">
            {t('gallerySubtitle')}
          </p>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#1A1714]">
            {t('galleryTitle')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl ${image.span} h-64 md:h-auto md:aspect-square ${
                image.span.includes('row-span-2') ? 'md:aspect-auto' : ''
              }`}
            >
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
