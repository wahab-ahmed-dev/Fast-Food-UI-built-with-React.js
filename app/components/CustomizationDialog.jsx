"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";


export default function CustomizationDialog({ menuItem }) {
    const [selectedOptions, setSelectedOptions] = useState({});
    const [quantity, setQuantity] = useState(1);
    const unitPrice = menuItem.price;
    const totalPrice = unitPrice * quantity;


  const handleOptionChange = (name, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
    
    

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="text-sm text-red-600 border-red-600 hover:bg-red-600 hover:text-white"
        >
          Customize
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader className="flex flex-row justify-between items-start">
          <div>
            <DialogTitle className="text-xl font-semibold">
              <VisuallyHidden>
                <DialogTitle>{menuItem.name}</DialogTitle>
                          </VisuallyHidden>
                          
              <p className="text-muted-foreground font-medium">
                Rs: {menuItem.price}
              </p>
            </DialogTitle>
          </div>
          <Image
            src={menuItem.image.url}
            alt={menuItem.image.alt || menuItem.name}
            width={70}
            height={70}
            className="rounded-md border object-cover"
          />
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {menuItem.customization?.map((custom) => (
            <div key={custom.id} className="space-y-2">
              <p className="text-md font-medium">{custom.title}</p>
              <RadioGroup
                defaultValue={custom.options?.[0]}
                onValueChange={(value) =>
                  handleOptionChange(custom.name, value)
                }
              >
                {custom.options?.map((opt, idx) => (
                  <div className="flex items-center space-x-2" key={idx}>
                    <RadioGroupItem
                      value={opt}
                      id={`${custom.name}-${idx}`}
                      className="border-red-600 text-red-600 data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600"
                    />
                    <label
                      htmlFor={`${custom.name}-${idx}`}
                      className="text-sm font-normal"
                    >
                      {opt}
                    </label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          ))}
        </div>
        <div className="mt-6 w-full max-w-screen-lg mx-auto overflow-x-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-bold w-full">
            {/* Quantity Controls */}
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                className="w-10 h-10 text-xl"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </Button>
              <span className="text-lg font-semibold w-6 text-center">
                {quantity}
              </span>
              <Button
                variant="outline"
                className="w-10 h-10 text-xl"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </Button>
            </div>

            {/* Total Price */}
            <div className="text-lg font-bold text-center min-w-[120px]">
              Total: Rs {totalPrice}
            </div>

            {/* Add to Cart Button */}
            <div className="flex-1">
              <Button className="w-full bg-red-600 hover:bg-red-700 text-white text-base py-6">
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
