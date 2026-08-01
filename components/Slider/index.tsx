"use client";

import React, { ReactNode, Children } from "react";
import 'swiper/css';
import 'swiper/css/pagination'
import { A11y, Pagination, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

type Props = {
    children: ReactNode;
    spaceBetween?: number;
    swiperSlideClassName?: string;
    swiperClassName?: string;
    hasPagination?: boolean;
};

export default function Slider({
    children,
    spaceBetween,
    swiperSlideClassName,
    swiperClassName,
    hasPagination,
}: Props) {
    const modules = hasPagination
        ? [Navigation, A11y, Pagination]
        : [Navigation, A11y];

    return (
        <Swiper 
        loop={false} 
        slidesPerView="auto" 
        spaceBetween={spaceBetween} 
        modules={modules} 
        className={swiperClassName} 
        maxBackfaceHiddenSlides={10}
        pagination={
            hasPagination ? {
                clickable: true,
            } : undefined
        }
        >
            {Children.toArray(children).map((slide, index) => {
                return (
                <SwiperSlide className={swiperSlideClassName} key={index}>
                {slide}
            </SwiperSlide>
            )
        })
        }
        </Swiper>
    )
}
