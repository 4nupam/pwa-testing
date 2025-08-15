import React, { useEffect, useState } from "react";
import useDataStore from "../../Zustand/GetData";
import CartProductCard from "../../Component/CartProductCard";
import PopUp from "../../Component/PopUp";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    addToCart,
  } = useDataStore();
  const { init } = useDataStore();

  const [showPopUp, setShowPopUp] = useState(false);

  useEffect(() => {
    init();
  }, [init]);

  const handleChoice = (choice) => {
    console.log("User chose:", choice);
    if (choice) {
      localStorage.setItem("diningChoice", choice);
    }
    setShowPopUp(false);
    // 🚀 Proceed to actual checkout flow here
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center gap-6 mt-5 p-2">
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-200 mb-6 text-center">
          Your Flavor Journey Awaits 🍔🍋
        </h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          <img src="/images/drinks.png" alt="Decor" className="object-contain w-full h-32 sm:h-40" />
          <img src="/images/lemon.png" alt="Lemon" className="object-contain w-full h-32 sm:h-40" />
          <img src="/images/delivery.png" alt="Decor 2" className="object-contain w-full h-32 sm:h-40" />
          <img src="/images/man.png" alt="Chef" className="object-contain w-full h-32 sm:h-40" />
          <img src="/images/burger.png" alt="Burger" className="object-contain w-full h-32 sm:h-40" />
          <img src="/images/tomato.png" alt="Tomato" className="object-contain w-full h-32 sm:h-40" />
        </div>
        <p className="mt-6 text-gray-200 text-center max-w-lg">
          Your cart is currently a blank canvas — ready to be filled with
          delicious moments. Add your favorites and make it a feast!
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-12 p-6 relative">
      {/* Show PopUp if needed */}
      {showPopUp && <PopUp onChoice={handleChoice} />}

      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold mb-6 text-gray-200">Your Cart</h2>
        <button
          onClick={clearCart}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Clear Cart
        </button>
      </div>

      <div className="space-y-4">
        {cart.map((item) => (
          <CartProductCard
            key={item.id}
            product={{
              ...item,
              addToCart,
              increaseQuantity,
              decreaseQuantity,
              removeFromCart,
            }}
          />
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center mb-8">
        <h3 className="text-xl font-semibold">Total: ₹{totalAmount}</h3>
        <button
          onClick={() => setShowPopUp(true)}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Check Out
        </button>
      </div>
    </div>
  );
};

export default Cart;
