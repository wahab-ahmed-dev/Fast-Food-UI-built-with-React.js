"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { useState } from "react";
import CustomizationDialog from "@/app/components/CustomizationDialog";

export default function KfcCard({ menuItem, priority = false }) {
  const [selectedOptions, setSelectedOptions] = useState({});

  const handleOptionChange = (name, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white px-2 py-4 space-y-2 w-full border-2 border-gray-200 rounded-xl shadow-xl hover:shadow-2xl transition duration-300 ease-in-out group relative flex flex-col justify-between h-full">
      <div className="relative w-full aspect-square overflow-hidden rounded-lg">
        <Image
          src={menuItem.image?.url}
          alt={menuItem.image.alt || menuItem.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300 ease-in-out"
          sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
          priority={priority}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
        />
      </div>

      <Heart className="text-red-600 stroke-red-600 hover:fill-red-600 sm:w-6 md:w-8 md:h-8 absolute top-2 right-2" />

      <h2 className="text-lg font-bold line-clamp-1">{menuItem.name}</h2>
      <p className="text-neutral-500 line-clamp-2 leading-[1.25] min-h-[2.6em]">
        {menuItem.description}
      </p>

      <div className="flex justify-between items-center mt-1">
        <p className="text-red text-lg font-bold">Rs: {menuItem.price}</p>
        {menuItem.customization && <CustomizationDialog menuItem={menuItem} />}
      </div>

      <div className="absolute left-1/2 bottom-0 translate-x-[-50%] translate-y-1/2">
        <button className="text-white bg-red-600 font-semibold w-36 py-1 lg:py-2 rounded-lg hover:bg-white hover:text-red-600 hover:scale-110 transition-all duration-300 ease-in-out border border-red-600">
          Add to cart
        </button>
      </div>
    </div>
  );
}
