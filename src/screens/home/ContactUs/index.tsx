import React from 'react';
import { useTranslation } from 'react-i18next';
import ContactForm from './components/ContactForm';

const ContactUs: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-[#f58634] py-[64px] lg:py-[160px] flex justify-center mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-[1400px] flex flex-col items-center px-4">
        <div className="text-center mb-12 lg:mb-24">
          <h2 className="text-white font-bold text-3xl sm:text-4xl lg:text-[48px] mb-6">
            {t('contact.title')}
          </h2>
          <p className="text-white text-base sm:text-lg lg:text-[18px] mb-12">
            {t('contact.subtitle')}
          </p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
};

export default ContactUs;
