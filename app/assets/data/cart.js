import Image1 from "@/app/assets/images/KFCMAIN1.jpg";
import Image2 from "@/app/assets/images/food2.jpg";
import Image3 from "@/app/assets/images/food3.jpg";
import Image4 from "@/app/assets/images/food4.jpg";

export const cartItems = [
  {
    id: 1,
    name: "Zinger Burger",
    price: 450,
    image: { url: Image1, alt: "Zinger Burger" },
    Quantity: 1,
  },
  {
    id: 2,
    name: "Chicken Wings Chicken Wings Chicken Wings Chicken Wings",
    Quantity: 3,
    price: 320,
    image: { url: Image2, alt: "Chicken Wings" },
  },
  {
    id: 3,
    name: "Beef Wrap",
    price: 500,
    image: { url: Image3, alt: "Beef Wrap" },
    Quantity: 2,
  },
  {
    id: 4,
    name: "French Fries",
    price: 150,
    image: { url: Image4, alt: "French Fries" },
    Quantity: 5,
  },
];
