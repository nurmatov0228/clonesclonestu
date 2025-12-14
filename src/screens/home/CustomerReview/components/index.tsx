import React, { useEffect, useState } from "react";
import VideoCard from "./VideoCard";
import CustomerService from "../../../../services/CustomerSevice";

// Define the type for the video data
interface Video {
  name: string;
  university: string;
  videoUrl: string;
  description?: string;
}

const VideoCardList: React.FC = () => {
  const [videoData, setVideoData] = useState<Video[]>([]);
  const customerService = new CustomerService();

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const customers = await customerService.getCustomers();
        const mappedData = customers.map((customer) => ({
          name: customer.name,
          university: customer.role,
          videoUrl: customer.video || "",
          description: customer.description || "",
        }));
        setVideoData(mappedData);
      } catch (error) {
        console.error("Error fetching customer data:", error);
      }
    };

    fetchCustomers();
  }, []);

  return (
    <div className="flex flex-col sm:flex-row flex-wrap justify-around items-center gap-4 sm:gap-6 p-4 sm:p-6 md:p-8">
      {videoData.map((video, index) => (
        <VideoCard key={index} {...video} />
      ))}
    </div>
  );
};

export default VideoCardList;
