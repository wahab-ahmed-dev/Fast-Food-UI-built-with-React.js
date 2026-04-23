import Image from "next/image";
import { Trash2, Minus, Plus } from "lucide-react"; // Install lucide-react for icons

export default function Cartitems({ items }) {
  return (
    <div className="p-4 flex flex-row items-center bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 mb-4 gap-6">
      {/* Product Image */}
      <div className="relative w-24 h-24 overflow-hidden rounded-md bg-gray-100 flex-shrink-0">
        <Image
          src={items.image.url}
          alt={items.name}
          className="object-cover w-full h-full"
          width={96}
          height={96}
        />
      </div>

      {/* Product Info */}
      <div className="flex-1">
        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          {items.name}
        </h2>

        {/* Price and Quantity */}
        <div className="flex items-center gap-4">
          <div className="text-lg font-bold text-gray-900">
            Rs. {items.price * items.Quantity}
          </div>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 mt-2">
          <button className="w-8 h-8 bg-gray-200 text-black rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors duration-200">
            <Minus size={16} />
          </button>
          <span className="text-sm font-semibold text-gray-700">
            {items.Quantity}
          </span>
          <button className="w-8 h-8 bg-gray-200 text-black rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors duration-200">
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Delete Button and Total Price */}
      <div className="flex flex-col items-end justify-between">
        {/* Delete Button */}
        <button className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all duration-200">
          <Trash2 size={16} />
        </button>

        {/* Total Price */}
        <div className="text-xl font-bold text-gray-900 mt-2">
          Rs. {items.price * items.Quantity}
        </div>
          </div>
          
    </div>
  );
}

      