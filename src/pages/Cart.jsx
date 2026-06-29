import React, { useContext } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { StoreContext } from "../context/Context";


const CartPage = () => {
    const { cart, removeFromCart, changeQty, cartTotal } = useContext(StoreContext)
    return (
        <div className="lg:grid-cols-3 gap-8">
            {/* Left - Cart Items */}
            <div className="lg:col-span-2 space-y-6">
                {cart.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white rounded-2xl shadow-md p-5 flex flex-col sm:flex-row gap-5 hover:shadow-lg transition"
                    >
                        {/* Product Image */}
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-32 h-32 rounded-xl object-cover"
                        />

                        {/* Product Details */}
                        <div className="flex-1 flex flex-col justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">
                                    {item.title}
                                </h2>

                                <p className="text-2xl font-bold text-indigo-600 mt-4">
                                    ₹{item.price}
                                </p>
                            </div>

                            {/* Quantity */}
                            <div className="flex items-center gap-3 mt-5">
                                <button onClick={() => changeQty("dec", item.id)} className="w-10 h-10 rounded-lg border flex items-center justify-center">
                                    <Minus size={18} />
                                </button>

                                <span className="text-lg font-semibold">
                                    {item.qty}
                                </span>

                                <button onClick={() => changeQty("inc", item.id)} className="w-10 h-10 rounded-lg border flex items-center justify-center">
                                    <Plus size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Remove */}
                        <button onClick={() => removeFromCart(item.id)} className="self-start text-red-500">
                            <Trash2 size={22} />
                        </button>
                    </div>
                ))}
            </div>

            {/* Right - Order Summary */}
            <div className="bg-white rounded-2xl shadow-md p-6 h-fit sticky top-5">
                <h2 className="text-2xl font-bold mb-6">
                    Total:${cartTotal}
                </h2>

                <button className="w-full mt-8 bg-indigo-600 text-white py-3 rounded-xl">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

export default CartPage; 