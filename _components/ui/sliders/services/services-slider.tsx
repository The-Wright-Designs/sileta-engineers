"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import ServicesCard from "@/_components/ui/sliders/services/services-card";

interface ServicesItem {
  heading: string;
  paragraph: string;
}

interface ServicesSliderProps {
  data: ServicesItem[];
}

export default function ServicesSlider({ data }: ServicesSliderProps) {
  return (
    <Swiper
      className="[--swiper-pagination-color:#ffffff] [--swiper-pagination-bullet-inactive-color:#ffffff]"
      spaceBetween={20}
      slidesPerView="auto"
      slidesOffsetBefore={32}
      slidesOffsetAfter={32}
      breakpoints={{
        600: {
          slidesPerView: 2,
          slidesOffsetBefore: 40,
          slidesOffsetAfter: 40,
        },
        925: { slidesPerView: 3 },
      }}
      modules={[Pagination]}
      pagination={{
        dynamicBullets: true,
        clickable: true,
      }}
    >
      {data.map((item, index) => (
        <SwiperSlide
          key={index}
          className="!h-auto pb-8 max-[599px]:!w-[256px]"
        >
          <ServicesCard
            heading={item.heading}
            paragraph={item.paragraph}
            index={index + 1}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
