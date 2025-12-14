import React, { useEffect, useState } from "react";
import JourneyService from "../../../../../services/JourneyService";
import { Journey } from "../../../../../libs/types/journey";

const OurJourney: React.FC = () => {
    const [journeyData, setJourneyData] = useState<Journey[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchJourneyData = async () => {
            try {
                const journeyService = new JourneyService();
                const data = await journeyService.getJourneys();
                setJourneyData(data);
            } catch {
                setError("Failed to load journey data.");
            } finally {
                setLoading(false);
            }
        };

        fetchJourneyData();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center mt-12">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#FF8225] border-t-transparent" />
            </div>
        );
    }

    if (error) {
        return <p className="text-center text-red-600 mt-12">{error}</p>;
    }

    const half = Math.ceil(journeyData.length / 2);
    const firstColumn = journeyData.slice(0, half);
    const secondColumn = journeyData.slice(half);

    const TimelineColumn = ({
        items,
        highlightFirstDot,
    }: {
        items: Journey[];
        highlightFirstDot?: boolean;
    }) => (
        <div className="relative">
            <div className="absolute left-[11px] top-0 h-full w-px bg-gray-300" />

            <ul className="space-y-10">
                {items.map((item, index) => (
                    <li key={index} className="relative flex gap-6">
                        {/* Dot */}
                        <span
                            className={`
                relative z-10 mt-1 h-6 w-6 rounded-full border-4
                ${
                    highlightFirstDot && index === 0
                        ? "bg-[#FF8225] border-[#FF8225]"
                        : "bg-white border-gray-400"
                }
              `}
                        />

                        {/* Content */}
                        <div>
                            <p className="text-[#5E6A6D] text-left mb-1">
                                {item.journeyYear}
                            </p>

                            <h3 className="text-lg font-semibold -mt-1">
                                {item.journeyTitle}
                            </h3>

                            <p className="text-[#5E6A6D] text-[18px] leading-[24px] tracking-[-0.18px]">
                                {item.journeyDesc}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );

    return (
        <section className="mx-auto max-w-[1400px] px-4 mt-12">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                {/* Left column */}
                <TimelineColumn items={firstColumn} highlightFirstDot />

                {/* Right column */}
                <TimelineColumn items={secondColumn} />
            </div>
        </section>
    );
};

export default OurJourney;
