import React from "react";
import { useSpring, animated } from "@react-spring/web";
import Photo from "../../../assets/hero-section/home.png";
import PartnerCarousel from "./components";
import Telegram from "../../../assets/hero-section/tg.svg";
import { useTranslation } from "react-i18next";
import { useGlobals } from "../../../app/hooks/useGlobals";

const HeroSection: React.FC = () => {
    const { t } = useTranslation();
    const { handleOpenModal } = useGlobals();

    const experienceProps = useSpring({
        from: { number: 0 },
        to: { number: 5 },
        config: { duration: 2000 },
    });

    const successRateProps = useSpring({
        from: { number: 0 },
        to: { number: 99 },
        config: { duration: 2000 },
    });

    return (
        <section className="pt-[80px] mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            {/* CONTAINER */}
            <div className="mx-auto max-w-[1400px] px-[90px] max-[1024px]:px-5">
                {/* GRID */}
                <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
                    {/* LEFT */}
                    <div className="py-[106px] max-[768px]:py-[60px] max-[480px]:py-[40px]">
                        <h1
                            className="mb-6 max-w-[564px] text-[64px] font-medium leading-[80px]
                           max-[1024px]:text-[56px] max-[1024px]:leading-[64px]
                           max-[768px]:text-[48px] max-[768px]:leading-[56px]
                           max-[480px]:text-[36px] max-[480px]:leading-[44px]"
                        >
                            {t("hero.title")}
                        </h1>

                        <p
                            className="mb-16 max-w-[465px] text-[18px] leading-6 text-[#5E6A6D]
                          max-[1024px]:mb-5 max-[1024px]:text-[16px]
                          max-[768px]:text-[14px]
                          max-[480px]:text-[12px]"
                        >
                            {t("hero.description")}
                        </p>

                        {/* BUTTONS */}
                        <div className="flex items-center">
                            <button
                                onClick={handleOpenModal}
                                className="flex items-center justify-center rounded-[20px] bg-[#FF8225] px-8 py-4 text-[20px] w-[300px] h-[60px]  text-white
                           max-[1024px]:px-3 max-[1024px]:py-3 max-[1024px]:text-[12px]
                           max-[768px]:px-5 max-[768px]:py-2 max-[768px]:text-[14px]
                           max-[480px]:px-4 max-[480px]:py-2 max-[480px]:text-[12px]"
                            >
                                {t("hero.free_consultation")}
                                <span className="ml-3 inline-block text-[30px]">→</span>
                            </button>

                            <button
                                onClick={() =>
                                    window.open(
                                        "https://t.me/studify_uz",
                                        "_blank"
                                    )
                                }
                                className="ml-6 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#FF8225]"
                            >
                                <img
                                    src={Telegram}
                                    alt="Telegram"
                                    className="mt-[2px] mr-[4px]"
                                />
                            </button>
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="flex justify-between py-[106px] max-[768px]:py-0">
                        <div className="relative w-full">
                            <img
                                src={Photo}
                                alt="University"
                                className="h-full w-full"
                            />

                            {/* YEARS EXPERIENCE */}
                            <div
                                className="absolute left-[40px] top-[20px] flex h-[58px] w-[194px] items-center justify-center
                              rounded-[24px] bg-[#FF8225]/10 text-[16px] font-semibold text-[#FF8225]
                              max-[768px]:left-0 max-[768px]:top-[-40px]"
                            >
                                <animated.span>
                                    {experienceProps.number.to((n) =>
                                        Math.round(n)
                                    )}
                                </animated.span>
                                &nbsp;{t("hero.years_experience")}
                            </div>

                            {/* SUCCESS RATE */}
                            <div
                                className="absolute bottom-[-50px] right-0 flex h-[118px] w-[118px] flex-col items-center
                              justify-center rounded-full bg-[#FF8225] text-center text-white
                              max-[768px]:h-[80px] max-[768px]:w-[80px]"
                            >
                                <div className="text-[24px] font-semibold max-[768px]:text-[16px]">
                                    <animated.span>
                                        {successRateProps.number.to((n) =>
                                            Math.round(n)
                                        )}
                                    </animated.span>
                                    %
                                </div>
                                <div className="font-semibold max-[768px]:text-[10px]">
                                    {t("hero.success_rate")}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PARTNERS */}
                <PartnerCarousel />
            </div>
        </section>
    );
};

export default HeroSection;
