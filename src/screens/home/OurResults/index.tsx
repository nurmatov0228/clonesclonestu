import React from "react";
import ResultsSwiper from "./components/Swiper";
import { useTranslation } from "react-i18next";

export default function OurResults() {
    const { t } = useTranslation();

    return (
        <section id="results" className="py-24 lg:py-18 md:py-15 sm:py-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1400px] px-4">
                <h2
                    className="text-center text-[#FF8225] text-[48px] leading-[56px] font-medium tracking-[-0.48px]
                       lg:text-[36px] lg:leading-[44px]
                       md:text-[32px] md:leading-[40px]
                       sm:text-[24px] sm:leading-[32px]"
                >
                    {t("results.title")}
                </h2>

                <p
                    className="mt-6 mx-auto text-center text-[#5E6A6D] text-[18px] leading-[24px] tracking-[-0.18px] w-[564px]
                      lg:text-[16px] lg:leading-[22px] lg:w-[480px]
                      md:text-[15px] md:leading-[20px] md:w-[90%]
                      sm:text-[14px] sm:leading-[18px] sm:w-full"
                >
                    {t("results.description")}
                </p>

                <ResultsSwiper />
            </div>
        </section>
    );
}
