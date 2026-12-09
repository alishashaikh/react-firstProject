import React from 'react'


function Hero() {
    return (
        <section id="home" className="bg-orange-50 min-h-[550px] px-4 sm:px-6 md:px-10 lg:px-16 py-12 sm:py-14 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10">

            {/* Left Content */}
            <div className="w-full md:w-1/2">

                <span className="bg-orange-100 text-orange-600 px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold">
                    Delicious Food, Delivered Fast!
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mt-6 leading-tight">
                    Enjoy Your
                    <span className="text-orange-500"> Favorite Food </span>
                    Anytime!
                </h1>

                <p className="text-gray-600 text-base sm:text-lg mt-5 sm:mt-6 leading-7 sm:leading-8 max-w-lg">
                    Discover delicious meals from the best restaurants
                    around you. Order your favorite food and get it
                    delivered fresh to your doorstep.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-7 sm:mt-8">

                    <button className="bg-orange-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-orange-600 transition">
                        Order Now →
                    </button>

                    <button className="border border-orange-500 text-orange-500 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-orange-500 hover:text-white transition">
                        Explore Menu
                    </button>

                </div>

                {/* Delivery Info */}
                <div className="flex flex-wrap gap-6 sm:gap-8 mt-8 sm:mt-10">

                    <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                            30 Min
                        </h3>
                        <p className="text-gray-500 text-sm">
                            Fast Delivery
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                            4.9 ★
                        </h3>
                        <p className="text-gray-500 text-sm">
                            Customer Rating
                        </p>
                    </div>

                </div>

            </div>

            {/* Right Image */}
            <div className="w-full md:w-1/2 flex justify-center">

                <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900"
                    alt="Delicious Burger"
                    className="w-full max-w-sm sm:max-w-md lg:max-w-lg h-64 sm:h-80 md:h-[400px] lg:h-[460px] rounded-2xl sm:rounded-3xl object-cover shadow-xl"
                />

            </div>

        </section>
    );
}

export default Hero;

