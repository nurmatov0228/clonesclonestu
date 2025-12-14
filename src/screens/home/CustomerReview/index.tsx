import React from 'react';
import VideoGrid from './components';
import { useTranslation } from 'react-i18next';

export default function CustomerReview() {
  const { t } = useTranslation();

  return (
    <div className="customer-review max-w-[1400px] mx-auto mt-12 px-4 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <h2 className="text-center text-[#FF8225] font-medium tracking-[-0.48px] 
                     text-[48px] leading-[56px] 
                     lg:text-[36px] lg:leading-[44px] 
                     md:text-[32px] md:leading-[40px] 
                     sm:text-[24px] sm:leading-[32px]">
        {t('reviews.title')}
      </h2>
      <p className="text-center text-[#5E6A6D] font-normal tracking-[-0.18px] 
                    mt-6 mx-auto 
                    w-[564px] 
                    lg:w-[480px] 
                    md:w-[90%] 
                    sm:w-full 
                    text-[18px] leading-[24px] 
                    lg:text-[16px] lg:leading-[22px] 
                    md:text-[15px] md:leading-[20px] 
                    sm:text-[14px] sm:leading-[18px]">
        {t('reviews.description')}
      </p>

      <VideoGrid />
    </div>
  );
}
