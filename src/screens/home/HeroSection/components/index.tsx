import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import UnilogosService from "../../../../services/UniLogosService";
import { serverApi } from "../../../../libs/types/config";

const PartnerCarousel: React.FC = () => {
    const [images, setImages] = useState<string[]>([]);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const service = new UnilogosService();
                const results = await service.getAllResults();
                const fetchedImages = results.map(
                    (item: { unilogosImages: string }) => item.unilogosImages
                );
                setImages(fetchedImages);
            } catch (error) {
                console.error("Error fetching images:", error);
            }
        };

        fetchImages();
    }, []);

    return (
        <div className="mt-12">
            <Swiper
                loop
                modules={[Autoplay]}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}
                speed={2000}
                spaceBetween={20}
                slidesPerView={1}
                breakpoints={{
                    320: { slidesPerView: 1, spaceBetween: 10 },
                    480: { slidesPerView: 2, spaceBetween: 15 },
                    768: { slidesPerView: 3, spaceBetween: 20 },
                    1024: { slidesPerView: 4, spaceBetween: 25 },
                    1440: { slidesPerView: 4, spaceBetween: 30 },
                }}
            >
                {images.map((image, index) => (
                    <SwiperSlide key={index}>
                        <div className="flex h-[150px] w-[250px] items-center justify-center">
                            <img
                                src={`${serverApi}/${image}`}
                                alt={`Slide ${index}`}
                                className="h-[150px] w-[250px] object-cover"
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default PartnerCarousel;
