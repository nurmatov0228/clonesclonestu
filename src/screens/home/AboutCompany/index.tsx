import React, { useState } from "react";
import OurTeam from "./components/ourTeam";
import AboutUs from "./components/aboutUs";
import { useTranslation } from "react-i18next";

interface TabPanelProps {
    children: React.ReactNode;
    value: number;
    index: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
    if (value !== index) return null;

    return (
        <div
            role="tabpanel"
            id={`tabpanel-${index}`}
            aria-labelledby={`tab-${index}`}
        >
            <div className="p-6">{children}</div>
        </div>
    );
}

export default function AboutCompany() {
    const { t } = useTranslation();
    const [value, setValue] = useState(0);

    const isTeamTab = value === 0;

    return (
        <section id="about" className="mx-auto max-w-[1400px] px-4 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-8">
            {/* Heading & Description */}
            <div className="text-center">
                <h2
                    className="
            text-[#FF8225]
            font-medium
            tracking-[-0.48px]
            text-[48px] leading-[56px]
            max-lg:text-[40px] max-lg:leading-[48px]
            max-md:text-[36px] max-md:leading-[44px]
            max-sm:text-[32px] max-sm:leading-[40px]
          "
                >
                    {t(
                        isTeamTab
                            ? "about_company.team_title"
                            : "about_company.about_title"
                    )}
                </h2>

                <p
                    className="
            mx-auto mt-2
            max-w-[540px]
            text-[#5E6A6D]
            font-normal
            tracking-[-0.18px]
            text-[18px] leading-[24px]
            max-lg:text-[16px] max-lg:leading-[22px]
            max-md:max-w-full max-md:px-5
            max-sm:text-[14px] max-sm:leading-[20px] max-sm:px-4
          "
                >
                    {t(
                        isTeamTab
                            ? "about_company.team_description"
                            : "about_company.about_description"
                    )}
                </p>
            </div>

            {/* Tabs */}
            <div className="mt-8 flex justify-center max-md:mt-6">
                <div className="flex items-center justify-center gap-6 max-md:gap-4 max-sm:gap-2">
                    {/* Team Tab */}
                    <button
                        onClick={() => setValue(0)}
                        className={`
                            w-[220px]
                            h-[48px]
                            capitalize
              rounded-full border
              font-semibold
              text-center
              transition-colors
              max-w-[220px]
              ${
                  value === 0
                      ? "bg-[#FF8225] text-[#FFF9F4] border-[rgba(94,106,109,0.2)] py-3 px-3"
                      : "bg-[#FFF9F4] text-[#FF8225] border-[rgba(94,106,109,0.2)] py-2 px-3"
              }
              text-[18px]
              max-lg:text-[13px] max-lg:px-5
              max-md:max-w-[120px] max-md:px-4
              max-sm:px-3 max-sm:text-[12px]
            `}
                    >
                        {t("about_company.tab_team")}
                    </button>

                    {/* About Tab */}
                    <button
                        onClick={() => setValue(1)}
                        className={`
                            w-[220px]
                            h-[48px]
                            capitalize
              rounded-full border
              font-semibold
              text-center
              transition-colors
              max-w-[220px]
              ${
                  value === 1
                      ? "bg-[#FF8225] text-[#FFF9F4] border-[rgba(94,106,109,0.2)] py-3 px-3"
                      : "bg-[#FFF9F4] text-[#FF8225] border-[rgba(94,106,109,0.2)] py-2 px-3"
              }
              text-[18px]
              max-lg:text-[13px] max-lg:px-5
              max-md:max-w-[120px] max-md:px-4
              max-sm:px-3 max-sm:text-[12px]
            `}
                    >
                        {t("about_company.tab_about")}
                    </button>
                </div>
            </div>

            {/* Panels */}
            <TabPanel value={value} index={0}>
                <OurTeam />
            </TabPanel>

            <TabPanel value={value} index={1}>
                <AboutUs />
            </TabPanel>
        </section>
    );
}
