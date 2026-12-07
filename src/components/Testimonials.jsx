import React from 'react'

function Testimonials() {
    return (
        <section className="px-8 md:px-16 py-20 bg-white">

            <div className="text-center mb-12">
                <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                    Customer Reviews
                </span>

                <h2 className="text-4xl font-bold text-gray-900 mt-3">
                    What Our <span className="text-orange-500">Customers Say</span>
                </h2>

                <p className="text-gray-600 mt-4">
                    Don't just take our word for it. Hear from our happy customers.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Review 1 */}
                <div className="bg-orange-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
                    <div className="text-yellow-500 text-xl mb-4">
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
                            className="w-14 h-14 rounded-full object-cover"
                        />

                        <div>
                            <h3 className="font-bold text-gray-900">Sarah Ahmed</h3>
                            <p className="text-sm text-gray-500">Happy Customer</p>
                        </div>
                    </div>
                </div>

                {/* Review 2 */}
                <div className="bg-orange-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
                    <div className="text-yellow-500 text-xl mb-4">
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
                            className="w-14 h-14 rounded-full object-cover"
                        />

                        <div>
                            <h3 className="font-bold text-gray-900">Ali Hassan</h3>
                            <p className="text-sm text-gray-500">Happy Customer</p>
                        </div>
                    </div>
                </div>

                {/* Review 3 */}
                <div className="bg-orange-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
                    <div className="text-yellow-500 text-xl mb-4">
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
                            className="w-14 h-14 rounded-full object-cover"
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
