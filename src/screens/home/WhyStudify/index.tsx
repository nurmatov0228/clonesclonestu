import React from "react";
import File from "../../../assets/why-studify/file.svg";
import OnBoarding from "../../../assets/why-studify/onboarding.svg";
import User from "../../../assets/why-studify/user.svg";
import { useTranslation } from "react-i18next";

const WhyStudify: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section
            id="why"
            className="mx-auto max-w-[1400px] px-[40px] py-[80px]
                 max-[1024px]:px-[30px] max-[1024px]:py-[80px]
                 max-[768px]:px-[20px] max-[768px]:py-[60px]
                 max-[480px]:px-[10px] max-[480px]:py-[20px]"
        >
            {/* TITLE */}
            <h2
                className="text-[#FF8225] text-[48px] font-medium leading-[56px] tracking-[-0.48px]
                   max-[1024px]:text-[40px] max-[1024px]:leading-[48px]
                   max-[768px]:text-[32px] max-[768px]:leading-[40px]
                   max-[480px]:text-[28px] max-[480px]:leading-[36px]"
            >
                {t("why_studify.title")}
            </h2>

            {/* DESCRIPTION */}
            <p
                className="mt-6 max-w-[564px] text-[#5E6A6D] text-[18px] leading-[24px] tracking-[-0.18px]
                   max-[1024px]:text-[16px] max-[1024px]:leading-[22px]
                   max-[768px]:text-[14px] max-[768px]:leading-[20px]
                   max-[480px]:text-[14px] max-[480px]:leading-[18px]"
            >
                {t("why_studify.description")}
            </p>

            {/* CARDS */}
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                {[
                    {
                        img: User,
                        title: t("why_studify.card_1_title"),
                        text: t("why_studify.card_1_text"),
                    },
                    {
                        img: File,
                        title: t("why_studify.card_2_title"),
                        text: t("why_studify.card_2_text"),
                    },
                    {
                        img: OnBoarding,
                        title: t("why_studify.card_3_title"),
                        text: t("why_studify.card_3_text"),
                    },
                ].map((card, index) => (
                    <div
                        key={index}
                        className="cursor-pointer rounded-[24px] border border-[rgba(94,106,109,0.2)]
                       bg-white p-[32px] transition-all duration-700
                       hover:scale-110 hover:border-[#FF8225]
                       hover:shadow-[0px_4px_12px_rgba(255,130,37,0.5)]
                       max-[1024px]:p-[24px]
                       max-[768px]:mt-6 max-[768px]:p-[20px]
                       max-[480px]:mt-5 max-[480px]:p-[16px]"
                    >
                        <img
                            src={card.img}
                            alt=""
                            className="h-[45px] w-[45px]"
                        />

                        <h3
                            className="mt-12 text-[#FF8225] text-[24px] font-medium leading-[28px] tracking-[-0.24px]
                         max-[1024px]:text-[20px] max-[1024px]:leading-[26px]
                         max-[768px]:text-[18px] max-[768px]:leading-[24px]
                         max-[480px]:text-[16px] max-[480px]:leading-[22px]"
                        >
                            {card.title}
                        </h3>

                        <p
                            className="mt-2 text-[#5E6A6D] text-[16px] leading-[24px]
                         max-[1024px]:text-[14px] max-[1024px]:leading-[22px]
                         max-[768px]:text-[14px] max-[768px]:leading-[20px]
                         max-[480px]:text-[12px] max-[480px]:leading-[18px]"
                        >
                            {card.text}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WhyStudify;
