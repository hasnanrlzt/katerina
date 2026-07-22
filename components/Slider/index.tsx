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
        let modules = [Navigation, A11y];
        if(!!hasPagination){
            modules.push(Pagination)
        }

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
            {Children.toArray(children).map((slide: any) => {
                return (
                <SwiperSlide className={swiperSlideClassName} key={slide.key}>
                {slide}
            </SwiperSlide>
            )
        })
        }
        </Swiper>
    )
}