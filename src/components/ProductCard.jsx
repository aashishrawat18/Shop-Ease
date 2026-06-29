import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/Context";

const ProductCard = ({
    image,
    title,
    price,
    oldPrice,
    discount,
    id }) => {

    const { addToCart } = useContext(StoreContext)

    return (
        <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group">

            {/* Product Image */}
            <div className="relative overflow-hidden">
                <Link to={`/overview/${id}`}>
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-60 object-cover group-hover:scale-105 transition duration-300"
                    />
                </Link>

                {/* Discount Badge */}
                {discount && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        {discount}% OFF
                    </span>
                )}
            </div>

            {/* Product Info */}
            <div className="p-4 space-y-3">
                <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                    {title}
                </h3>

                {/* Price Section */}
                <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-indigo-600">
                        ₹{price}
                    </span>

                </div>

                {/* Add to Cart Button */}
                <button
                    onClick={() => {
                        addToCart(
                            {
                                image,
                                title,
                                price,
                                oldPrice,
                                discount,
                                id,
                                qty: 1
                            }
                        )
                    }}
                    className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-300">
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;