import React from 'react'

function About() {
    return (
        <section className="px-8 md:px-16 py-20 bg-white">

            <div className="flex flex-col md:flex-row items-center gap-12">

                {/* Left Image */}
                <div className="w-full md:w-1/2">
                    <img
                        src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
                        alt="Fresh Delicious Food"
                        className="w-full h-[400px] object-cover rounded-3xl shadow-lg"
                    />
                </div>

                {/* Right Content */}
                <div className="w-full md:w-1/2">

                    <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                        About QuickBite
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 leading-tight">
                        We Bring Your
                        <span className="text-orange-500"> Favorite Food </span>
                        To Your Doorstep
                    </h2>

                    <p className="text-gray-600 leading-8 mt-6">
                        At QuickBite, we believe great food makes
                        every moment special. We connect you with
                        the best restaurants and deliver fresh,
                        delicious meals right to your doorstep.
                    </p>

                    {/* Features */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">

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

                    <button className="mt-9 bg-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition">
                        Explore More →
                    </button>

                </div>

            </div>

        </section>
    );
}

export default About;
