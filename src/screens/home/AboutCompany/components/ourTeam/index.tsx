import React, { useEffect, useState } from "react";
import Photo from "../../../../../assets/uni-photo.jpeg";
import TeamService from "../../../../../services/TeamService";
import { Team } from "../../../../../libs/types/team";
import { serverApi } from "../../../../../libs/types/config";

const OurTeam: React.FC = () => {
    const [teamMembers, setTeamMembers] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTeams = async () => {
            setLoading(true);
            setError(null);

            try {
                const teamService = new TeamService();
                const teams = await teamService.getTeams();
                setTeamMembers(teams);
            } catch (err) {
                console.error("Error fetching team members:", err);
                setError("Failed to load team members.");
            } finally {
                setLoading(false);
            }
        };

        fetchTeams();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center py-12">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#FF8225] border-t-transparent" />
            </div>
        );
    }

    if (error) {
        return <p className="text-center text-red-600 py-8">{error}</p>;
    }

    return (
        <div className="mt-5">
            <div
                className="
          grid
          grid-cols-1
          gap-8
          justify-items-center
          sm:grid-cols-2
          md:grid-cols-4
        "
            >
                {teamMembers.map((member) => {
                    const imageSrc = member.image
                        ? `${serverApi}/${member.image}`
                        : Photo;

                    return (
                        <div key={member._id} className="text-center">
                            {/* Image */}
                            <img
                                src={imageSrc}
                                alt={member.name}
                                className="
                  cursor-pointer
                  w-[260px]
                  h-[266px]
                  object-cover
                  rounded-t-[20px]
                  mb-5
                  transition-all
                  duration-300
                  ease-in-out
                  hover:shadow-[0px_4px_12px_8px_rgba(255,130,37,0.2)]
                  hover:scale-110
                "
                            />

                            {/* Name */}
                            <h3 className="text-lg font-semibold text-center">
                                {member.name}
                            </h3>

                            {/* Role */}
                            <p className="text-sm text-gray-500 text-center">
                                {member.role}
                            </p>

                            {/* Description */}
                            <p className="text-sm text-center mt-1">
                                {member.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default OurTeam;
