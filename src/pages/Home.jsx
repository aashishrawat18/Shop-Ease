// import React from 'react'
// import Hero from '../components/Hero'

// const Home = () => {
//     return (
//         <div>
//             <Hero
//                 title="Big Sale is Live!"
//                 subtitle="Discover amazing deals on top brands."
//                 bgImage="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
//                 buttonText="Shop Now"
//                 buttonLink="/shop"
//             />
//         </div>
//     )
// }

// export default Home

import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";

const Hero = () => {
    return (
        <section className="bg-gradient-to-r from-indigo-50 via-white to-blue-50">
            <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div>
                        <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">
                            <ShoppingBag size={16} />
                            New Collection 2026
                        </span>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-6 leading-tight">
                            Discover Your
                            <span className="text-indigo-600"> Perfect Style</span>
                        </h1>

                        <p className="mt-6 text-gray-600 text-lg leading-8">
                            Shop the latest fashion, electronics, shoes, accessories,
                            and much more at unbeatable prices.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-8">
                            <Link
                                to="/products"
                                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg transition duration-300"
                            >
                                Shop Now
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/categories"
                                className="border border-gray-300 hover:border-indigo-600 hover:text-indigo-600 px-6 py-3 rounded-lg transition duration-300"
                            >
                                Browse Categories
                            </Link>
                        </div>

                        <div className="flex gap-10 mt-12">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">10K+</h2>
                                <p className="text-gray-500">Happy Customers</p>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">500+</h2>
                                <p className="text-gray-500">Products</p>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">99%</h2>
                                <p className="text-gray-500">Positive Reviews</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative flex justify-center">
                        <div className="absolute w-80 h-80 bg-indigo-200 rounded-full blur-3xl opacity-40"></div>

                        <img
                            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
                            alt="Shopping"
                            className="relative rounded-3xl shadow-2xl w-full max-w-md object-cover"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
