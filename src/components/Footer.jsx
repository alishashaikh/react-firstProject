import { FaFacebookF, FaInstagram, FaXTwitter, FaTiktok, FaYoutube } from "react-icons/fa6";
import { FaLocationDot, FaPhone, FaEnvelope } from "react-icons/fa6";

function Footer() {
    return (
        <footer id="contact" className="bg-gray-900 text-white px-4 sm:px-6 md:px-10 lg:px-16 pt-12 sm:pt-16 pb-8">

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 sm:gap-10">

                {/* Logo and Description */}
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold">
                        Quick<span className="text-orange-500">Bite.</span>
                    </h2>

                    <p className="text-gray-400 mt-5 leading-7">
                        Delicious food delivered fresh to your doorstep.
                        Enjoy your favorite meals with QuickBite.
                    </p>

                    <div className="flex flex-wrap gap-3 sm:gap-4 mt-6 text-lg sm:text-xl">

    <a href="https://facebook.com" target="_blank" rel="noreferrer"
        className="bg-gray-800 p-3 rounded-full hover:bg-orange-500 transition">
        <FaFacebookF />
    </a>

    <a href="https://instagram.com" target="_blank" rel="noreferrer"
        className="bg-gray-800 p-3 rounded-full hover:bg-orange-500 transition">
        <FaInstagram />
    </a>

    <a href="https://x.com" target="_blank" rel="noreferrer"
        className="bg-gray-800 p-3 rounded-full hover:bg-orange-500 transition">
        <FaXTwitter />
    </a>

    <a href="https://tiktok.com" target="_blank" rel="noreferrer"
        className="bg-gray-800 p-3 rounded-full hover:bg-orange-500 transition">
        <FaTiktok />
    </a>

    <a href="https://youtube.com" target="_blank" rel="noreferrer"
        className="bg-gray-800 p-3 rounded-full hover:bg-orange-500 transition">
        <FaYoutube />
    </a>

</div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-bold mb-5">Quick Links</h3>

                    <ul className="space-y-3 text-gray-400">
                        <li><a href="#" className="hover:text-orange-500">Home</a></li>
                        <li><a href="#" className="hover:text-orange-500">About Us</a></li>
                        <li><a href="#" className="hover:text-orange-500">Our Menu</a></li>
                        <li><a href="#" className="hover:text-orange-500">Contact</a></li>
                    </ul>
                </div>

                {/* Opening Hours */}
                <div>
                    <h3 className="text-xl font-bold mb-5">Opening Hours</h3>

                    <p className="text-gray-400 mb-3">Monday - Friday</p>
                    <p className="text-white">09:00 AM - 10:00 PM</p>

                    <p className="text-gray-400 mt-4 mb-3">Saturday - Sunday</p>
                    <p className="text-white">10:00 AM - 11:00 PM</p>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-xl font-bold mb-5">Contact Us</h3>

                    
<div className="space-y-5">

    <div className="flex items-start gap-3 text-gray-400">
        <FaLocationDot className="text-orange-500 text-xl mt-1" />
        <p>Karachi, Pakistan</p>
    </div>

    <div className="flex items-center gap-3 text-gray-400">
        <FaPhone className="text-orange-500 text-lg" />
        <a href="tel:+923001234567" className="hover:text-orange-500 transition">
            +92 300 1234567
        </a>
    </div>

    <div className="flex items-center gap-3 text-gray-400">
        <FaEnvelope className="text-orange-500 text-lg" />
        <a href="mailto:info@quickbite.com" className="hover:text-orange-500 transition">
            info@quickbite.com
        </a>
    </div>

</div>

                </div>

            </div>

            <div className="border-t border-gray-700 mt-10 sm:mt-12 pt-6 text-center">
                <p className="text-gray-400 text-sm">
                    © 2026 QuickBite. All Rights Reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;

