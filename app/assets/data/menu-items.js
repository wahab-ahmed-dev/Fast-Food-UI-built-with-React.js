import Image1 from "@/app/assets/images/food1.jpeg";
import Image2 from "@/app/assets/images/food2.jpg";
import Image3 from "@/app/assets/images/food3.jpg";
import Image4 from "@/app/assets/images/food4.jpg";
import Image5 from "@/app/assets/images/food5.jpeg";
import Image6 from "@/app/assets/images/food6.jpeg";
import Image7 from "@/app/assets/images/food7.jpg";
import Image8 from "@/app/assets/images/food8.jpeg";
import Image9 from "@/app/assets/images/food9.jpeg";


export const menuItems = [
  {
    id: 1,
    name: "Zinger Burger",
    description:
      "Crispy chicken fillet topped with lettuce, mayo, and cheese in a sesame seed bun.",
    price: 450,
    image: { url: Image1, alt: "Zinger Burger" },
    // customization: [
    //   {
    //     id: 1,
    //     name: "drink",
    //     title: "Select your Drink",
    //     options: ["Coke", "Sprite", "Mineral Water"],
    //   },
    //   {
    //     id: 2,
    //     name: "spice",
    //     title: "Spice Level",
    //     options: ["Normal", "Spicy", "Extra Spicy"],
    //   },
    //   {
    //     id: 3,
    //     name: "extras",
    //     title: "Add Extras",
    //     options: ["Cheese", "Bacon", "Avocado"],
    //   },
    // ],
  },
  {
    id: 2,
    name: "Chicken Wings",
    description:
      "Spicy and crispy fried chicken wings served with a side of ranch.",
    price: 320,
    image: { url: Image2, alt: "Chicken Wings" },
    customization: [
      {
        id: 1, 
        name: "sauce",
        title: "Choose your Sauce",
        options: ["Ranch", "BBQ", "Buffalo"],
      },
      {
        id: 2,
        name: "quantity",
        title: "Quantity",
        options: ["6 pcs", "12 pcs", "18 pcs"],
      },
    ],
  },
  {
    id: 3,
    name: "Beef Wrap",
    description:
      "Grilled beef strips, fresh veggies, and special sauce wrapped in a tortilla.",
    price: 500,
    image: { url: Image3, alt: "Beef Wrap" },
    customization: [
      {
        id: 1,
        name: "drink",
        title: "Select your Drink",
        options: ["Iced Tea", "Lemonade", "Mineral Water"],
      },
      {
        id: 2,
        name: "wrap_type",
        title: "Wrap Type",
        options: ["Tortilla", "Whole Wheat", "Gluten-Free"],
      },
      {
        id: 3,
        name: "spicy",
        title: "Spice Level",
        options: ["Mild", "Medium", "Hot"],
      },
    ],
  },
  {
    id: 4,
    name: "French Fries",
    description: "Golden, crispy french fries served with ketchup.",
    price: 150,
    image: { url: Image4, alt: "French Fries" },
    customization: [
      {
        id: 1,
        name: "size",
        title: "Select Size",
        options: ["Small", "Medium", "Large"],
      },
      {
        id: 2,
        name: "dips",
        title: "Choose Dips",
        options: ["Ketchup", "Mayo", "Cheese Sauce"],
      },
    ],
  },
  {
    id: 5,
    name: "BBQ Chicken Pizza",
    description:
      "Classic pizza topped with BBQ chicken, onions, and mozzarella cheese.",
    price: 750,
    image: { url: Image5, alt: "BBQ Chicken Pizza" },
    customization: [
      {
        id: 1,
        name: "size",
        title: "Select Size",
        options: ["Small", "Medium", "Large"],
      },
      {
        id: 2,
        name: "crust",
        title: "Choose Crust",
        options: ["Thin", "Thick", "Cheese Stuffed"],
      },
      {
        id: 3,
        name: "extra_toppings",
        title: "Extra Toppings",
        options: ["Olives", "Mushrooms", "Jalapenos"],
      },
    ],
  },
  {
    id: 6,
    name: "Veggie Burger",
    description:
      "Grilled vegetable patty, lettuce, tomato, and mayo in a whole wheat bun.",
    price: 400,
    image: { url: Image6, alt: "Veggie Burger" },
    customization: [
      {
        id: 1,
        name: "bread",
        title: "Choose Bread",
        options: ["Whole Wheat", "Multigrain", "Gluten-Free"],
      },
      {
        id: 2,
        name: "sauce",
        title: "Select Sauce",
        options: ["Mayo", "Mustard", "Vegan Sauce"],
      },
      {
        id: 3,
        name: "extras",
        title: "Add Extras",
        options: ["Cheese", "Avocado", "Pickles"],
      },
    ],
  },
  {
    id: 7,
    name: "Cheese Nuggets",
    description: "Deep-fried cheese nuggets with a crispy coating.",
    price: 280,
    image: { url: Image7, alt: "Cheese Nuggets" },
    customization: [
      {
        id: 1,
        name: "dip",
        title: "Choose Dip",
        options: ["Ketchup", "Ranch", "BBQ"],
      },
      {
        id: 2,
        name: "portion",
        title: "Select Portion",
        options: ["6 pcs", "12 pcs", "18 pcs"],
      },
    ],
  },
  {
    id: 8,
    name: "Chicken Sandwich",
    description:
      "Juicy grilled chicken, lettuce, and spicy mayo in a soft bun.",
    price: 350,
    image: { url: Image8, alt: "Chicken Sandwich" },
    customization: [
      {
        id: 1,
        name: "bread",
        title: "Choose Bread",
        options: ["White", "Whole Wheat", "Multigrain"],
      },
      {
        id: 2,
        name: "spicy",
        title: "Spice Level",
        options: ["Mild", "Medium", "Hot"],
      },
      {
        id: 3,
        name: "extras",
        title: "Add Extras",
        options: ["Cheese", "Bacon", "Extra Mayo"],
      },
    ],
  },
  {
    id: 9,
    name: "Fried Fish",
    description: "Crispy fried fish fillets served with tartar sauce.",
    price: 350,
    image: { url: Image9, alt: "Fried Fish" },
    customization: [
      {
        id: 1,
        name: "sauce",
        title: "Select Sauce",
        options: ["Tartar", "Mayo", "Hot Sauce"],
      },
      {
        id: 2,
        name: "side",
        title: "Choose Side",
        options: ["Fries", "Salad", "Rice"],
      },
    ],
  },
];
