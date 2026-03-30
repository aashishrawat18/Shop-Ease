import React from "react";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Brand Info */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">ShopEase</h2>
                    <p className="text-sm leading-6">
                        Your one-stop destination for the best products at unbeatable prices.
                        Quality, trust, and fast delivery guaranteed.
                    </p>

                    {/* Social Icons */}
                    <div className="flex gap-4 mt-4">
                        <Facebook className="hover:text-white cursor-pointer transition" />
                        <Instagram className="hover:text-white cursor-pointer transition" />
                        <Twitter className="hover:text-white cursor-pointer transition" />
                        <Linkedin className="hover:text-white cursor-pointer transition" />
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition">Home</a></li>
                        <li><a href="#" className="hover:text-white transition">Shop</a></li>
                        <li><a href="#" className="hover:text-white transition">Categories</a></li>
                        <li><a href="#" className="hover:text-white transition">Contact</a></li>
                    </ul>
                </div>

                {/* Customer Service */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Customer Service</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition">My Account</a></li>
                        <li><a href="#" className="hover:text-white transition">Orders Tracking</a></li>
                        <li><a href="#" className="hover:text-white transition">Wishlist</a></li>
                        <li><a href="#" className="hover:text-white transition">FAQs</a></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Newsletter</h3>
                    <p className="text-sm mb-4">
                        Subscribe to get updates on new arrivals and special offers.
                    </p>
                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-3 py-2 rounded-l-md focus:outline-none text-gray-900"
                        />
                        <button className="bg-indigo-600 px-4 py-2 rounded-r-md text-white hover:bg-indigo-700 transition">
                            Subscribe
                        </button>
                    </div>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} ShopEase. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;