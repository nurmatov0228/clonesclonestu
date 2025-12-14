import { useRef, useState } from "react";

interface VideoCardProps {
    name: string;
    university: string;
    videoUrl: string; // YouTube URL (watch/shorts/youtu.be)
    description?: string; // optional
    showDescription?: boolean; // optional, default false
}

const VideoCard: React.FC<VideoCardProps> = ({
    name,
    university,
    videoUrl,
    description,
    showDescription = false,
}) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const iframeRef = useRef<HTMLIFrameElement>(null);

    const getEmbedUrl = (url: string): string => {
        const m = url.match(
            /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([^?&/]+)/
        );
        const id = m ? m[1] : "";
        return id
            ? `https://www.youtube.com/embed/${id}?enablejsapi=1&rel=0&modestbranding=1`
            : url;
    };

    const handlePlayButtonClick = () => {
        setIsPlaying(true);
        iframeRef.current?.contentWindow?.postMessage(
            '{"event":"command","func":"playVideo","args":""}',
            "*"
        );
    };

    return (
        <div className="max-w-full sm:max-w-[345px] md:max-w-[365px] mx-auto">
            <div className="relative w-full sm:w-[345px] md:w-[365px] h-[240px] sm:h-[320px] md:h-[480px] rounded-[20px] overflow-hidden">
                <iframe
                    ref={iframeRef}
                    width="100%"
                    height="100%"
                    src={getEmbedUrl(videoUrl)}
                    title={name}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="rounded-[20px]"
                />
                {!isPlaying && (
                    <button
                        onClick={handlePlayButtonClick}
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white"
                        aria-label="play video"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-20 w-20"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </button>
                )}
            </div>

            <div className="mt-2 text-center">
                <h3 className="text-lg font-semibold">{name}</h3>
                {showDescription && description && (
                    <p className="text-gray-600 text-sm mt-1">{description}</p>
                )}
            </div>
        </div>
    );
};

export default VideoCard;
