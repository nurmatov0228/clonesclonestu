import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const PANELS = ["panel1", "panel2", "panel3", "panel4", "panel5"];

const ApplicationSteps: React.FC = () => {
    const { t } = useTranslation();
    const [expanded, setExpanded] = useState<string>("panel2");

    const content = t(`steps.${expanded}.content`, { returnObjects: true }) as {
        subtitle?: string;
        text: string;
    }[];

    return (
        <div className="flex justify-between gap-24">
            {/* LEFT ACCORDION */}
            <div className="min-w-[465px]">
                {PANELS.map((panel) => {
                    const isActive = expanded === panel;

                    return (
                        <button
                            key={panel}
                            onClick={() => setExpanded(panel)}
                            className={`mb-6 flex w-full h-[65px] items-center justify-between rounded-[24px] border p-4 text-left transition-all duration-700
                ${
                    isActive
                        ? "border-[#FF8225] text-[#FF8225] shadow-[0px_4px_12px_8px_rgba(255,130,37,0.3)] h-[78px]"
                        : "border-[rgba(94,106,109,0.20)] text-[#5E6A6D] h-[65px]"
                }`}
                        >
                            <span className="text-[16px] font-medium">
                                {t(`steps.${panel}.title`)}
                            </span>

                            {/* ICON */}
                            <span
                                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all duration-700
                  ${
                      isActive
                          ? "rotate-90 border-[#FF8225] text-[#FF8225]"
                          : "border-[#5E6A6D] text-[#5E6A6D]"
                  }`}
                            >
                                ▶
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* RIGHT CONTENT */}
            <div className="w-[55%] rounded-[24px] border border-[rgba(94,106,109,0.20)] bg-white p-8">
                <h3 className="mb-5 text-[28px] font-medium text-[#FF8225]">
                    {t(`steps.${expanded}.title`)}
                </h3>

                {content.map((item, index) => (
                    <div key={index} className="mt-4">
                        {item.subtitle && (
                            <p className="font-bold text-[#333]">
                                {item.subtitle}
                            </p>
                        )}
                        <p className="mt-1 text-[#5E6A6D]">{item.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ApplicationSteps;
