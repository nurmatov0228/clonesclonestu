import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import uzFlag from '../../../assets/flags/uz-flag.png';
import ruFlag from '../../../assets/flags/ru-flag.png';
import enFlag from '../../../assets/flags/eng-flag.png';

const LANGUAGES = {
  uz: { label: 'UZ', flag: uzFlag },
  ru: { label: 'RU', flag: ruFlag },
  en: { label: 'EN', flag: enFlag },
};

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const rawLang = (i18n.language || 'en').split('-')[0];
  const currentLang = (rawLang in LANGUAGES ? rawLang : 'en') as keyof typeof LANGUAGES;

  const toggleDropdown = () => setOpen((prev) => !prev);

  const changeLanguage = (lng: keyof typeof LANGUAGES) => {
    i18n.changeLanguage(lng);
    setOpen(false);
  };

  return (
    <div className="relative">
      {/* Trigger */}
      <button
        type="button"
        onClick={toggleDropdown}
        className="flex items-center bg-[#ff7b40] text-white gap-2 rounded-md px-[10px] py-[10px] cursor-pointer hover:bg-[#ff6f3c]"
      >
        <img
          src={LANGUAGES[currentLang].flag}
          alt={currentLang}
          className="w-8 h-5"
        />
        <span>{LANGUAGES[currentLang].label}</span>
        <span className="text-xs">▾</span>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 top-[110%] z-[1000] rounded-md border border-[#ddd] bg-white p-2 shadow-[0_2px_6px_rgba(0,0,0,0.15)]">
          {Object.entries(LANGUAGES).map(([code, { label, flag }]) => {
            if (code === currentLang) return null;

            return (
              <button
                key={code}
                type="button"
                onClick={() => changeLanguage(code as keyof typeof LANGUAGES)}
                className="flex items-center gap-2 p-1 text-black hover:rounded hover:bg-[#f0f0f0]"
              >
                <img src={flag} alt={label} className="w-8" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
