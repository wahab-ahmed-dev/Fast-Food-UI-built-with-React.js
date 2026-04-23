"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import KfcCard from "@/app/components/KFcCard.jsx";

export default function TopDeals({ items }) {
  return (
    <div className="mt-8">
      <h1 className="text-red-600 text-3xl font-extrabold text-center mt-8 mb-1">
        Top Deals
      </h1>
      <hr className="w-36 mx-auto h-2 bg-red-400 rounded-full" />
      <p className="text-center text-gray-500 mb-4">
        Get the best deals on your favorite KFC items.
      </p>

      <div className="relative">
        <Carousel className="w-11/12 px-4 mx-auto gap-4">
          <CarouselContent className="-ml-4 mb-12">
            {items.map((item, index) => (
              <CarouselItem
                key={index}
                className="pl-4 basis-2/3 sm:basis-2/5 md:basis-1/4"
              >
                <KfcCard menuItem={item} />
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation Buttons */}
          <CarouselPrevious className="absolute top-1/2 left-0 z-10 -translate-y-1/2 bg-primary text-black hover:bg-red-700 w-10 h-10 rounded-full flex items-center justify-center" />
          <CarouselNext className="absolute top-1/2 right-0 z-10 -translate-y-1/2 bg-primary text-red hover:bg-red-700 w-10 h-10 rounded-full flex items-center justify-center" />
        </Carousel>
      </div>
    </div>
  );
}
