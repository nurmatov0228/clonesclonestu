import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const PANELS = ["panel1", "panel2", "panel3", "panel4", "panel5"];

const MobileAccordion: React.FC = () => {
    const { t } = useTranslation();
    const [expanded, setExpanded] = useState<string | null>(null);

    const togglePanel = (panel: string) => {
        setExpanded((prev) => (prev === panel ? null : panel));
    };

    return (
        <div className="mt-10">
            {PANELS.map((panel) => {
                const isActive = expanded === panel;

                const content = t(`steps.${panel}.content`, {
                    returnObjects: true,
                }) as {
                    subtitle?: string;
                    text: string;
                }[];

                return (
                    <div
                        key={panel}
                        className={`mb-5 rounded-[24px] transition-all duration-300
              ${
                  isActive
                      ? "border border-[#FF8225] bg-white p-4 shadow-[0px_4px_12px_8px_rgba(255,130,37,0.3)]"
                      : "border border-transparent"
              }`}
                    >
                        {/* HEADER */}
                        <button
                            onClick={() => togglePanel(panel)}
                            className={`flex w-full items-center justify-between rounded-[20px] px-4 py-3 text-left transition-all duration-700
                ${isActive ? "text-[#FF8225]" : "text-[#5E6A6D]"}
              `}
                        >
                            <span className="text-[16px] font-medium">
                                {t(`steps.${panel}.title`)}
                            </span>

                            {/* ICON */}
                            <span
                                className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-700
                  ${
                      isActive
                          ? "rotate-0 border-[#FF8225] text-[#FF8225]"
                          : "rotate-90 border-[#5E6A6D] text-[#5E6A6D]"
                  }`}
                            >
                                ▶
                            </span>
                        </button>

                        {/* CONTENT */}
                        <div
                            className={`overflow-hidden transition-all duration-700
                ${isActive ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}
              `}
                        >
                            <div className="px-4 pb-4 pt-2">
                                {content.map((item, index) => (
                                    <div key={index} className="mt-3">
                                        {item.subtitle && (
                                            <p className="font-bold text-[#333]">
                                                {item.subtitle}
                                            </p>
                                        )}
                                        <p className="mt-1 text-[#5E6A6D]">
                                            {item.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default MobileAccordion;
