
import { useState } from "react";

function Navbar() {
    var [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="w-full bg-white shadow-md sticky top-0 z-50">

            <div className="px-4 sm:px-6 md:px-10 lg:px-16 py-3 sm:py-4 flex items-center justify-between gap-3">

                {/* Logo */}
                <a href="#home" className="text-2xl sm:text-3xl font-bold text-gray-900 shrink-0">
                    Quick<span className="text-orange-500">Bite.</span>
                </a>

                {/* Desktop Menu */}
                <ul className="hidden xl:flex items-center gap-4 2xl:gap-7 text-gray-700 font-medium text-sm 2xl:text-base">

                    <li>
                        <a href="#home" className="hover:text-orange-500 transition">
                            Home
                        </a>
                    </li>

                    <li>
                        <a href="#about" className="hover:text-orange-500 transition">
                            About Us
                        </a>
                    </li>

                    <li>
                        <a href="#food-cards" className="hover:text-orange-500 transition">
                            Menu
                        </a>
                    </li>
                    <li>
    <a href="#popular-dishes" className="hover:text-orange-500 transition">
        Popular Dishes
    </a>
</li>

                    <li>
                        <a href="#categories" className="hover:text-orange-500 transition">
                            Categories
                        </a>
                    </li>

                    <li>
                        <a href="#testimonials" className="hover:text-orange-500 transition">
                            Reviews
                        </a>
                    </li>

                    <li>
                        <a href="#contact" className="hover:text-orange-500 transition">
                            Contact
                        </a>
                    </li>

                </ul>

                {/* Desktop Button */}
                <a href="#food-cards"
                    className="hidden xl:block bg-orange-500 text-white px-5 py-3 rounded-full font-semibold hover:bg-orange-600 transition whitespace-nowrap">
                    Order Now
                </a>

                {/* Mobile Menu Button */}
                <button
                    onClick={function() {
                        setMenuOpen(!menuOpen);
                    }}
                    className="xl:hidden text-3xl text-gray-900 p-1"
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="xl:hidden bg-white px-4 sm:px-6 pb-5 shadow-md">

                    <ul className="flex flex-col gap-4 text-gray-700 font-medium">

                        <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>

                        <li><a href="#about" onClick={() => setMenuOpen(false)}>About Us</a></li>

                        <li><a href="#food-cards" onClick={() => setMenuOpen(false)}>Menu</a></li>

                        <li><a href="#popular-dishes" onClick={() => setMenuOpen(false)}>Popular Dishes</a></li>

                        <li><a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a></li>

                        <li><a href="#testimonials" onClick={() => setMenuOpen(false)}>Reviews</a></li>

                        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>

                    </ul>

                    <a
                        href="#food-cards"
                        onClick={() => setMenuOpen(false)}
                        className="inline-block mt-6 bg-orange-500 text-white px-6 py-3 rounded-full font-semibold"
                    >
                        Order Now
                    </a>

                </div>
            )}

        </nav>
    );
}

export default Navbar;
