import React from 'react'


function Hero() {
    return (
        <section className="bg-orange-50 min-h-[550px] px-8 md:px-16 py-16 flex flex-col md:flex-row items-center justify-between gap-10">

            {/* Left Content */}
            <div className="w-full md:w-1/2">

                <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-sm font-semibold">
                    Delicious Food, Delivered Fast!
                </span>

                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mt-6 leading-tight">
                    Enjoy Your
                    <span className="text-orange-500"> Favorite Food </span>
                    Anytime!
                </h1>

                <p className="text-gray-600 text-lg mt-6 leading-8 max-w-lg">
                    Discover delicious meals from the best restaurants
                    around you. Order your favorite food and get it
                    delivered fresh to your doorstep.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 mt-8">

                    <button className="bg-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition">
                        Order Now →
                    </button>

                    <button className="border border-orange-500 text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-500 hover:text-white transition">
                        Explore Menu
                    </button>

                </div>

                {/* Delivery Info */}
                <div className="flex flex-wrap gap-8 mt-10">

                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">
                            30 Min
                        </h3>
                        <p className="text-gray-500 text-sm">
                            Fast Delivery
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">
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
                    className="w-full max-w-lg rounded-3xl object-cover shadow-xl"
                />

            </div>

        </section>
    );
}

export default Hero;

