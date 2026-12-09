import React from 'react'

function About() {
    return (
        <section id="about" className="px-4 sm:px-6 md:px-10 lg:px-16 py-12 sm:py-16 lg:py-20 bg-white">

            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">

                {/* Left Image */}
                <div className="w-full md:w-1/2">
                    <img
                        src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
                        alt="Fresh Delicious Food"
                        className="w-full h-64 sm:h-80 lg:h-[400px] object-cover rounded-2xl sm:rounded-3xl shadow-lg"
                    />
                </div>

                {/* Right Content */}
                <div className="w-full md:w-1/2">

                    <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                        About QuickBite
                    </span>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
                        We Bring Your
                        <span className="text-orange-500"> Favorite Food </span>
                        To Your Doorstep
                    </h2>

                    <p className="text-gray-600 leading-7 sm:leading-8 mt-5 sm:mt-6">
                        At QuickBite, we believe great food makes
                        every moment special. We connect you with
                        the best restaurants and deliver fresh,
                        delicious meals right to your doorstep.
                    </p>

                    {/* Features */}
                    <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 sm:gap-5 mt-7 sm:mt-8">

                        <div className="flex items-center gap-3">
                            <span className="text-2xl">🥗</span>
                            <div>
                                <h3 className="font-bold text-gray-900">
                                    Fresh Food
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Always fresh meals
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-2xl">🚀</span>
                            <div>
                                <h3 className="font-bold text-gray-900">
                                    Fast Delivery
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Delivered quickly
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-2xl">⭐</span>
                            <div>
                                <h3 className="font-bold text-gray-900">
                                    Best Quality
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Quality you can trust
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-2xl">❤️</span>
                            <div>
                                <h3 className="font-bold text-gray-900">
                                    Made With Love
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Food for everyone
                                </p>
                            </div>
                        </div>

                    </div>

                    <button className="mt-7 sm:mt-9 bg-orange-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-orange-600 transition">
                        Explore More →
                    </button>

                </div>

            </div>

        </section>
    );
}

export default About;
