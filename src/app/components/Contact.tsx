import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function Contact() {
  const { t, language } = useLanguage();

  const contactInfo = [
    {
      icon: MapPin,
      title: t('location'),
      detail: t('locationAddress'),
    },
    {
      icon: Clock,
      title: t('hours'),
      detail: t('hoursTime'),
    },
    {
      icon: Phone,
      title: t('phone'),
      detail: t('phoneNumber'),
    },
    {
      icon: Mail,
      title: t('email'),
      detail: t('emailAddress'),
    },
  ];

  return (
    <section id="contact" className="py-24 bg-[#1B4332]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#2D6A4F] font-medium mb-3 text-xs tracking-[0.3em] uppercase text-emerald-300/70">
            {t('contactSubtitle')}
          </p>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white">
            {t('contactTitle')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 rounded-full mb-4">
                <item.icon className="w-6 h-6 text-emerald-300" />
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-white/70 text-sm whitespace-pre-line">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 rounded-2xl overflow-hidden h-64 md:h-80"
        >
          <div className="w-full h-full bg-white/5 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-emerald-300/50 mx-auto mb-3" />
              <p className="text-white/50 text-sm">
                {language === 'en' ? 'Interactive map would be embedded here' : 'سيتم تضمين خريطة تفاعلية هنا'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
