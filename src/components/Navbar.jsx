
function Navbar() {
    return (
        <nav className="w-full bg-white px-8 md:px-16 py-5 flex items-center justify-between shadow-sm">

            {/* Logo */}
            <div className="text-3xl font-bold text-gray-900">
                Quick<span className="text-orange-500">Bite.</span>
            </div>

            {/* Navigation Links */}
            <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                <li>
                    <a href="#" className="text-orange-500">Home</a>
                </li>

            
                <li>
                    <a href="#" className="hover:text-orange-500 transition">About Us</a>
                </li>

                <li>
                    <a href="#" className="hover:text-orange-500 transition"> Categories</a>
                </li>
                  <li>
                    <a href="#" className="hover:text-orange-500 transition"> PopularFood</a>
                </li>
                  <li>
                    <a href="#" className="hover:text-orange-500 transition"> Testimonials</a>
                </li>
                <li>
                    <a href="#" className="hover:text-orange-500 transition"> contact us </a>
                </li>
            </ul>

            {/* Buttons */}
            <div className="flex items-center gap-5">

                <button className="text-2xl hover:text-orange-500">
                    ⌕
                </button>

                <button className="text-xl">
                    🛒
                </button>

                <button className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition">
                    Order Now
                </button>

            </div>

        </nav>
    );
}

export default Navbar;
