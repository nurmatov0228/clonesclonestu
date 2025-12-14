import React from "react";
import ApplicationSteps from "./components";
import MobileAccordion from "./components/MobileAccordion";
import { useTranslation } from "react-i18next";

const Process: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section id="process" className="w-full bg-white mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <div
                className="mx-auto max-w-[1400px] px-[60px] py-[100px]
                      max-[1024px]:px-[40px] max-[1024px]:py-[80px]
                      max-[768px]:px-[30px] max-[768px]:py-[60px]
                      max-[480px]:px-[20px] max-[480px]:py-[40px]"
            >
                {/* HEADING */}
                <h2
                    className="text-[48px] font-medium leading-[56px] tracking-[-0.48px] text-[#FF8225]
                       max-[1024px]:text-[40px] max-[1024px]:leading-[48px]
                       max-[768px]:text-[36px] max-[768px]:leading-[44px]
                       max-[480px]:text-[32px] max-[480px]:leading-[40px]"
                >
                    {t("process.title")}
                </h2>

                {/* DESCRIPTION */}
                <p
                    className="mt-6 max-w-[564px] text-[18px] leading-[24px] tracking-[-0.18px] text-[#5E6A6D]
                      max-[1024px]:text-[16px] max-[1024px]:leading-[22px]
                      max-[768px]:max-w-full
                      max-[480px]:text-[14px] max-[480px]:leading-[20px]"
                >
                    {t("process.description")}
                </p>

                {/* CONTENT */}
                <div className="mt-12">
                    {/* Desktop */}
                    <div className="hidden max-[600px]:hidden md:block">
                        <ApplicationSteps />
                    </div>

                    {/* Mobile */}
                    <div className="block md:hidden">
                        <MobileAccordion />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
