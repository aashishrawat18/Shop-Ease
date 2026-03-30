import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-6">
            <div className="text-center max-w-md">

                {/* 404 Number */}
                <h1 className="text-6xl md:text-7xl font-bold text-gray-900">
                    404
                </h1>

                {/* Divider */}
                <div className="w-16 h-1 bg-gray-300 mx-auto my-6"></div>

                {/* Title */}
                <h2 className="text-2xl font-semibold text-gray-800">
                  Page Not Found
                </h2>

                {/* Description */}
                <p className="text-gray-500 mt-4">
                    The page you are looking for might have been removed,
                    renamed, or is temporarily unavailable.
                </p>

                {/* Button */}
                <Link
                    to="/"
                    className="inline-block mt-6 px-6 py-3 border border-gray-900 text-gray-900 font-medium rounded-md hover:bg-gray-900 hover:text-white transition duration-300"
                >
                   Back To Home
                </Link>

            </div>
        </div>
    );
};

export default NotFound;