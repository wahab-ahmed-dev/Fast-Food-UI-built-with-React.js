import {cartItems} from "@/app/assets/data/cart.js"
import Cart from "@/app/components/cart.jsx"

export default function cart() {
    return (
      <div className="p-8 bg-white">
        <h1 className="text-3xl font-bold text-center text-Black py-4">
          Shopping Cart
        </h1>

        {cartItems.map((items) => (
          <Cart key={items.id} items={items} />
        ))}
      </div>
    );
}