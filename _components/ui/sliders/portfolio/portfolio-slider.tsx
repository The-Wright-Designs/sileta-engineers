"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import PortfolioCard from "@/_components/ui/sliders/portfolio/portfolio-card";

interface PortfolioItem {
  category: string;
  client: string;
  description: string;
  image: string;
}

interface PortfolioSliderProps {
  data: PortfolioItem[];
}

export default function PortfolioSlider({ data }: PortfolioSliderProps) {
  return (
    <Swiper
      spaceBetween={20}
      slidesPerView="auto"
      slidesOffsetBefore={32}
      slidesOffsetAfter={32}
      breakpoints={{
        800: { slidesOffsetBefore: 40, slidesOffsetAfter: 40 },
      }}
      modules={[Pagination]}
      pagination={{
        dynamicBullets: true,
        clickable: true,
      }}
    >
      {data.map((item, index) => (
        <SwiperSlide key={item.image} className="!h-auto !w-[256px] pb-8">
          <PortfolioCard
            category={item.category}
            client={item.client}
            description={item.description}
            image={item.image}
            imageAlt={`${item.client} - ${item.category}`}
            priority={index < 2}
            cssClasses="h-full"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
