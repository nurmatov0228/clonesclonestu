import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';
import ResultService, { Result } from '../../../../../services/ResultService';
import { serverApi } from '../../../../../libs/types/config';

const ResultsSwiper = () => {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      const resultService = new ResultService();
      try {
        const resultsData = await resultService.getAllResults();
        setResults(resultsData);
      } catch (error) {
        console.error("Error fetching results:", error);
        setError("Failed to load results. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  const handleImageClick = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage(null);
  };

  if (loading) {
    return <div className="text-center mt-12">Loading...</div>;
  }

  if (error) {
    return <div className="text-center mt-12 text-orange-500 font-bold">{error}</div>;
  }

  if (!results.length) {
    return (
      <div className="flex justify-center items-center h-[30vh] text-orange-500 text-xl font-bold">
        No Data found!
      </div>
    );
  }

  return (
    <div className="results-swiper mt-12 max-w-[1400px] mx-auto">
      <Swiper
        spaceBetween={30}
        slidesPerView={4}
        slidesPerGroup={1}
        loop={true}
        modules={[Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        speed={800}
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 10 },
          480: { slidesPerView: 2, spaceBetween: 15 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 4, spaceBetween: 30 },
        }}
      >
        {results.map((result) => (
          <SwiperSlide key={result._id} className="p-2">
            <div
              className="w-[240px] h-[340px] rounded-[24px] shadow-[0_4px_12px_8px_rgba(255,130,37,0.2)] overflow-hidden cursor-pointer"
              onClick={() => handleImageClick(`${serverApi}/${result.resultImages}`)}
            >
              <img
                src={`${serverApi}/${result.resultImages}`}
                alt={`Result ${result._id}`}
                className="w-full h-full object-contain rounded-[24px]"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Modal for Image Preview */}
      {open && selectedImage && (
        <div
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
          onClick={handleClose}
        >
          <div
            className="bg-white rounded-2xl shadow-xl p-0 max-h-[90vh] max-w-[95%] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Selected Result"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsSwiper;
