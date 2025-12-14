import React, { MouseEvent, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Logo from '../../../assets/Logo_footer.svg';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  const handleNavClick = useCallback(
    (e: MouseEvent, sectionId: string) => {
      e.preventDefault();
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    },
    []
  );

  const ScrollLink = ({
    section,
    children,
  }: {
    section: string;
    children: React.ReactNode;
  }) => (
    <a
      href={`#${section}`}
      onClick={(e) => handleNavClick(e, section)}
      className="text-[15px] transition-colors hover:text-[#ff7f50]"
      role="button"
      aria-label={typeof children === 'string' ? children : section}
    >
      {children}
    </a>
  );

  return (
    <footer className="bg-white py-16 pb-7 text-[#333] overflow-x-hidden mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] px-5">
        {/* TOP GRID */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* BRAND */}
          <div className="leading-[30px] max-md:text-center">
            <img
              src={Logo}
              alt="Studify logo"
              className="mx-auto mb-3 w-[160px] md:mx-0"
            />

            <address className="not-italic">
              <p className="my-1">{t('footer.description')}</p>
              <p className="my-1">{t('footer.address')}</p>

              <p className="my-1">
                Tel:{' '}
                <a
                  href={`tel:${t('footer.phone')}`}
                  className="transition hover:text-[#ff7f50]"
                >
                  {t('footer.phone')}
                </a>
              </p>

              <p className="my-1">
                E-mail:{' '}
                <a
                  href={`mailto:${t('footer.email')}`}
                  className="transition hover:text-[#ff7f50]"
                >
                  {t('footer.email')}
                </a>
              </p>
            </address>

            {/* SOCIAL */}
            <div
              className="mt-3 flex items-center justify-center gap-2 md:justify-start"
              aria-label={t('footer.follow')}
            >
              {[
                { href: 'https://t.me/studify_uz', label: 'Telegram', path: 'M9.036 15.936l-.396 5.58c.567 0 .81-.243 1.107-.54l2.655-2.52 5.502 4.02c1.008.555 1.728.264 1.98-.93l3.588-16.83c.315-1.47-.54-2.04-1.512-1.65L1.44 9.48c-1.38.54-1.356 1.32-.243 1.665l4.572 1.425L17.7 5.04c.567-.375 1.083-.168.657.21' },
                { href: 'https://www.instagram.com/studify.uz', label: 'Instagram', path: 'M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zm-5 3.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm0 7.3A2.8 2.8 0 1 1 14.8 12 2.8 2.8 0 0 1 12 14.8zm4.7-7.9a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2z' },
                { href: 'https://www.linkedin.com/company/studifyuz/', label: 'LinkedIn', path: 'M4.98 3.5C4.98 4.9 3.9 6 2.5 6S0 4.9 0 3.5 1.08 1 2.48 1s2.5 1.1 2.5 2.5zM0.5 8h4V24h-4V8zM8.5 8h3.8v2.2h.1c.5-1 1.9-2.2 3.9-2.2 4.2 0 5 2.7 5 6.3V24h-4v-7.7c0-1.8 0-4.1-2.5-4.1s-2.9 1.9-2.9 4v7.8h-4V8z' },
                { href: 'https://www.youtube.com/channel/UCq4pNsRhm_no1V5b0iEc-5Q', label: 'YouTube', path: 'M23.498 6.186a2.986 2.986 0 0 0-2.104-2.112C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.394.529A2.986 2.986 0 0 0 .502 6.186 31.17 31.17 0 0 0 0 12a31.17 31.17 0 0 0 .502 5.814 2.986 2.986 0 0 0 2.104 2.112c1.889.529 9.394.529 9.394.529s7.505 0 9.394-.529a2.986 2.986 0 0 0 2.104-2.112A31.17 31.17 0 0 0 24 12a31.17 31.17 0 0 0-.502-5.814zM9.545 15.568V8.432L15.818 12 9.545 15.568z' },
              ].map((icon) => (
                <a
                  key={icon.label}
                  href={icon.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={icon.label}
                  className="p-1 transition hover:text-[#ff7f50] flex items-center justify-center"
                >
                  <svg  width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d={icon.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* ABOUT */}
          <div className="max-md:text-center">
            <h4 className="mb-3 text-[18px] font-bold text-[#ff7f50]">
              {t('footer.about_us')}
            </h4>
            <nav className="flex flex-col gap-1 max-md:items-center">
              <ScrollLink section="why">{t('footer.why')}</ScrollLink>
              <ScrollLink section="process">{t('footer.process')}</ScrollLink>
              <ScrollLink section="about">{t('footer.about')}</ScrollLink>
              <ScrollLink section="pricing">{t('footer.pricing')}</ScrollLink>
              <ScrollLink section="results">{t('footer.results')}</ScrollLink>
              <ScrollLink section="blog">{t('footer.blog')}</ScrollLink>
            </nav>
          </div>

          {/* SERVICES */}
          <div className="max-md:text-center">
            <h4 className="mb-3 text-[18px] font-bold text-[#ff7f50]">
              {t('footer.services')}
            </h4>
            <nav className="flex flex-col gap-1 max-md:items-center">
              <ScrollLink section="university">{t('footer.university')}</ScrollLink>
              <ScrollLink section="scholarships">{t('footer.scholarships')}</ScrollLink>
              <ScrollLink section="work_travel">{t('footer.work_travel')}</ScrollLink>
              <ScrollLink section="language">{t('footer.language')}</ScrollLink>
            </nav>
          </div>

          {/* RESOURCES */}
          <div className="max-md:text-center">
            <h4 className="mb-3 text-[18px] font-bold text-[#ff7f50]">
              {t('footer.resources')}
            </h4>
            <nav className="flex flex-col gap-1 max-md:items-center">
              <ScrollLink section="visa">{t('footer.visa')}</ScrollLink>
              <ScrollLink section="articles">{t('footer.articles')}</ScrollLink>
              <ScrollLink section="success">{t('footer.success')}</ScrollLink>
              <ScrollLink section="faq">{t('footer.faq')}</ScrollLink>
            </nav>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-10 border-t pt-5 text-center">
          <div className="mb-2">
            <a href="/privacy" className="mx-1 transition hover:text-[#ff7f50]">
              {t('footer.privacy_policy')}
            </a>
            <span className="mx-1">•</span>
            <a href="/terms" className="mx-1 transition hover:text-[#ff7f50]">
              {t('footer.terms_conditions')}
            </a>
          </div>

          <p className="text-[14px] text-[#6c757d]">
            © 2025 Studify. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
