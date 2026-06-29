import React from "react";

const ProductSkeleton = () => {
    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">
            {/* Image Skeleton */}
            <div className="relative">
                <div className="w-full h-60 bg-gray-300"></div>

                {/* Discount Badge Skeleton */}
                <div className="absolute top-3 left-3 w-14 h-6 bg-gray-400 rounded-full"></div>
            </div>

            {/* Product Info */}
            <div className="p-4 space-y-4">
                {/* Product Name */}
                <div className="h-5 w-3/4 bg-gray-300 rounded"></div>

                {/* Price */}
                <div className="h-6 w-1/3 bg-gray-300 rounded"></div>

                {/* Button */}
                <div className="h-10 w-full bg-gray-300 rounded-lg"></div>
            </div>
        </div>
    );
};

export default ProductSkeleton;