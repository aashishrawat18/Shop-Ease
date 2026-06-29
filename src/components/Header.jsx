import React, { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { data, Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../context/Context";

const Header = () => {

    const { cart } = useContext(StoreContext)
    const location = useLocation();

    const [isOpen, setIsOpen] = useState(false);


    const items = [
        {
            title: "Home",
            path: "/"
        },
        {
            title: "About",
            path: "/about"
        },
        {
            title: "Store",
            path: "/store"
        },
        {
            title: "Contact",
            path: "/contact"
        },
    ]

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <h1 className="text-2xl font-bold text-indigo-600 cursor-pointer">
                    ShopEase
                </h1>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 font-medium">
                    <ul className="flex gap-6">
                        {
                            items.map((item, index) => {
                                const active = location.pathname == item.path;
                                return (
                                    <Link key={index} to={item.path}> <li className={` ${active ? "bg-blue-600 text-white font-bold" : ""}cursor-pointer px-4 py-1 text-black rounded-2xl`}>{item.title}</li></Link>
                                )
                            })
                        }
                    </ul>
                </nav>

                {/* Search + Cart */}
                <div className="hidden md:flex items-center gap-4">

                    {/* Search */}
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    {/* Cart */}
                    <Link to="/cart">
                        <div className="relative cursor-pointer">
                            <ShoppingCart size={26} />
                            <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
                                {cart.length ?? 0}
                            </span>
                        </div>
                    </Link>

                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white px-6 pb-4 space-y-4 shadow-lg">
                    <a href="#" className="block hover:text-indigo-600">Home</a>
                    <a href="#" className="block hover:text-indigo-600">Shop</a>
                    <a href="#" className="block hover:text-indigo-600">Categories</a>
                    <a href="#" className="block hover:text-indigo-600">Contact</a>

                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <Link to="/cart">
                        <div className="flex items-center gap-2 cursor-pointer">
                            <ShoppingCart size={22} />
                            <span>Cart({cart.length ?? 0})</span>
                        </div>
                    </Link>

                </div>
            )}
        </header>
    );
};

export default Header;