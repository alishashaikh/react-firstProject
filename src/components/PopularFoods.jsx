import React from 'react'


function PopularDishes() {
    return (
        <section className="px-8 md:px-16 py-20 bg-white">

            <div className="text-center mb-12">
                <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                    Our Popular Dishes
                </span>

                <h2 className="text-4xl font-bold text-gray-900 mt-3">
                    Our Most <span className="text-orange-500">Popular Food</span>
                </h2>

                <p className="text-gray-600 mt-4">
                    Taste the food everyone loves.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
                    <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" alt="Burger" className="w-full h-56 object-cover" />
                    <div className="p-6">
                        <div className="flex justify-between">
                            <h3 className="text-xl font-bold">Classic Burger</h3>
                            <span className="text-orange-500 font-bold">Rs. 550</span>
                        </div>
                        <p className="text-gray-500 mt-3">Juicy burger with fresh vegetables and cheese.</p>
                        <div className="flex justify-between items-center mt-5">
                            <span className="text-yellow-500">★★★★★ 4.9</span>
                            <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
                    <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" alt="Pizza" className="w-full h-56 object-cover" />
                    <div className="p-6">
                        <div className="flex justify-between">
                            <h3 className="text-xl font-bold">Cheese Pizza</h3>
                            <span className="text-orange-500 font-bold">Rs. 900</span>
                        </div>
                        <p className="text-gray-500 mt-3">Delicious pizza topped with extra cheese.</p>
                        <div className="flex justify-between items-center mt-5">
                            <span className="text-yellow-500">★★★★★ 4.8</span>
                            <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
                    <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600" alt="Pasta" className="w-full h-56 object-cover" />
                    <div className="p-6">
                        <div className="flex justify-between">
                            <h3 className="text-xl font-bold">Creamy Pasta</h3>
                            <span className="text-orange-500 font-bold">Rs. 650</span>
                        </div>
                        <p className="text-gray-500 mt-3">Creamy pasta with a rich and tasty sauce.</p>
                        <div className="flex justify-between items-center mt-5">
                            <span className="text-yellow-500">★★★★★ 4.7</span>
                            <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>


                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
                    <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600" alt="Pasta" className="w-full h-56 object-cover" />
                    <div className="p-6">
                        <div className="flex justify-between">
                            <h3 className="text-xl font-bold">Creamy Pasta</h3>
                            <span className="text-orange-500 font-bold">Rs. 650</span>
                        </div>
                        <p className="text-gray-500 mt-3">Creamy pasta with a rich and tasty sauce.</p>
                        <div className="flex justify-between items-center mt-5">
                            <span className="text-yellow-500">★★★★★ 4.7</span>
                            <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>


                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
                    <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600" alt="Pasta" className="w-full h-56 object-cover" />
                    <div className="p-6">
                        <div className="flex justify-between">
                            <h3 className="text-xl font-bold">Creamy Pasta</h3>
                            <span className="text-orange-500 font-bold">Rs. 650</span>
                        </div>
                        <p className="text-gray-500 mt-3">Creamy pasta with a rich and tasty sauce.</p>
                        <div className="flex justify-between items-center mt-5">
                            <span className="text-yellow-500">★★★★★ 4.7</span>
                            <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>



                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
                    <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600" alt="Pasta" className="w-full h-56 object-cover" />
                    <div className="p-6">
                        <div className="flex justify-between">
                            <h3 className="text-xl font-bold">Creamy Pasta</h3>
                            <span className="text-orange-500 font-bold">Rs. 650</span>
                        </div>
                        <p className="text-gray-500 mt-3">Creamy pasta with a rich and tasty sauce.</p>
                        <div className="flex justify-between items-center mt-5">
                            <span className="text-yellow-500">★★★★★ 4.7</span>
                            <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>

                

            </div>
        </section>
    );
}

export default PopularDishes;

