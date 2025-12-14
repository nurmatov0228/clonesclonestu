import React from 'react';
import { useTranslation } from 'react-i18next';

export default function PricePackage() {
  const { t } = useTranslation();

  const packages = [
    { key: 'basic' },
    { key: 'premium' },
    { key: 'zero' },
  ];

  return (
    <section
      id="pricing"
      className="bg-[rgba(255,130,37,0.05)] py-16 md:py-12 sm:py-12 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-8"
    >
      <div className="mx-auto max-w-[1400px] px-4">
        <h2 className="text-center text-[#FF8225] text-[48px] leading-[56px] font-medium tracking-[-0.48px]
                       lg:text-[48px] lg:leading-[48px]
                       md:text-[40px] md:leading-[44px]
                       sm:text-[32px] sm:leading-[40px]">
          {t('pricing.title')}
        </h2>

        <p className="mx-auto mt-6 text-center text-[#5E6A6D] text-[18px] leading-[24px] tracking-[-0.18px] w-[540px]
                      lg:text-[18px] lg:leading-[24px] lg:w-[80%]
                      md:text-[16px] md:leading-[20px] md:w-full
                      sm:text-[14px] sm:leading-[20px] sm:px-4">
          {t('pricing.description')}
        </p>

        <div className="mt-[50px] flex justify-around gap-4 flex-wrap">
          {packages.map((pkg) => (
            <div
              key={pkg.key}
              className="relative flex flex-col justify-between h-[600px] w-full md:w-[27%]
                         rounded-[24px] border border-[rgba(94,106,109,0.2)] bg-white
                         p-7 cursor-pointer overflow-hidden transition-all duration-400 ease-in-out
                         hover:scale-[1.03] hover:z-10 hover:bg-[#FF8225] hover:border-white group"
            >
              <div>
                <h3 className="text-[#FF8225] text-[24px] leading-[28px] font-medium tracking-[-0.24px]
                               lg:text-[22px] lg:leading-[26px]
                               md:text-[20px] md:leading-[24px]
                               sm:text-[18px] sm:leading-[22px]
                               group-hover:text-white">
                  {t(`pricing.${pkg.key}.title`)}
                </h3>

                <p className="mt-4 text-[#5E6A6D] text-[16px] leading-[24px]
                              lg:text-[15px]
                              md:text-[14px] 
                              sm:text-[13px]
                              group-hover:text-white">
                  {t(`pricing.${pkg.key}.desc`)}
                </p>

                <div className="my-7 h-px bg-[rgba(94,106,109,0.2)] group-hover:bg-white" />

                <ul className="flex-1 overflow-y-auto space-y-2">
                  {(t(`pricing.${pkg.key}.features`, { returnObjects: true }) as string[]).map(
                    (feature, index) => (
                      <li
                        key={index}
                        className="text-[#5E6A6D] text-[14px] leading-[20px] overflow-y-auto group-hover:text-white"
                      >
                        {feature}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <button
                className="self-center mt-8 rounded-[20px] border border-[#FF8225]
                           px-16 py-3 text-[14px] font-medium leading-[24px] tracking-[-0.18px]
                           text-[#FF8225] transition-all duration-300
                           md:w-[100%]
                           lg:px-20 lg:text-[13px] lg:mt-[60px]
                           md:px-15 md:text-[12px] md:mt-[40px]
                           sm:px-10 sm:text-[12px] sm:mt-8
                           group-hover:bg-white group-hover:text-[#FF8225]"
              >
                {t('pricing.button')}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
