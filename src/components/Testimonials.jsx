import React from 'react'

function Testimonials() {
    return (
        <section id="testimonials" className="px-4 sm:px-6 md:px-10 lg:px-16 py-12 sm:py-16 lg:py-20 bg-white">

            <div className="text-center mb-8 sm:mb-12">
                <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                    Customer Reviews
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
                    What Our <span className="text-orange-500">Customers Say</span>
                </h2>

                <p className="text-gray-600 mt-4">
                    Don't just take our word for it. Hear from our happy customers.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">

                {/* Review 1 */}
                <div className="bg-orange-50 p-5 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
                    <div className="text-yellow-500 text-lg sm:text-xl mb-4">
                        ★★★★★
                    </div>

                    <p className="text-gray-600 leading-7">
                        "Amazing food and super fast delivery! The burger was fresh
                        and delicious. I will definitely order again."
                    </p>

                    <div className="flex items-center gap-4 mt-6">
                        <img
                            src="https://i.pravatar.cc/100?img=47"
                            alt="Customer"
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                        />

                        <div>
                            <h3 className="font-bold text-gray-900">Sarah Ahmed</h3>
                            <p className="text-sm text-gray-500">Happy Customer</p>
                        </div>
                    </div>
                </div>

                {/* Review 2 */}
                <div className="bg-orange-50 p-5 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
                    <div className="text-yellow-500 text-lg sm:text-xl mb-4">
                        ★★★★★
                    </div>

                    <p className="text-gray-600 leading-7">
                        "QuickBite has become my favorite food delivery service.
                        Great taste, reasonable prices and excellent service."
                    </p>

                    <div className="flex items-center gap-4 mt-6">
                        <img
                            src="https://i.pravatar.cc/100?img=12"
                            alt="Customer"
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                        />

                        <div>
                            <h3 className="font-bold text-gray-900">Ali Hassan</h3>
                            <p className="text-sm text-gray-500">Happy Customer</p>
                        </div>
                    </div>
                </div>

                {/* Review 3 */}
                <div className="bg-orange-50 p-5 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
                    <div className="text-yellow-500 text-lg sm:text-xl mb-4">
                        ★★★★★
                    </div>

                    <p className="text-gray-600 leading-7">
                        "I love the variety of food options. Ordering is easy
                        and everything arrives fresh. Highly recommended!"
                    </p>

                    <div className="flex items-center gap-4 mt-6">
                        <img
                            src="https://i.pravatar.cc/100?img=44"
                            alt="Customer"
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                        />

                        <div>
                            <h3 className="font-bold text-gray-900">Ayesha Khan</h3>
                            <p className="text-sm text-gray-500">Happy Customer</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Testimonials;
