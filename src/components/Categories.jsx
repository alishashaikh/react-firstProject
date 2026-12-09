
function Categories() {
    return (
        <section id="categories" className="px-4 sm:px-6 md:px-10 lg:px-16 py-12 sm:py-16 lg:py-20 bg-orange-50">

            <div className="text-center mb-8 sm:mb-12">
                <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                    Our Categories
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
                    Explore Our <span className="text-orange-500">Menu</span>
                </h2>

                <p className="text-gray-600 mt-4">
                    Choose from a variety of delicious food categories.
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5 lg:gap-6">

                <div className="bg-white p-3 sm:p-5 lg:p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://plus.unsplash.com/premium_photo-1673439304183-8840bd0dc1bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Pizza" className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold mt-3 sm:mt-4">Pizza</h3>
                    <p className="text-gray-500 text-sm mt-2">12 Items</p>
                </div>

                <div className="bg-white p-3 sm:p-5 lg:p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://images.unsplash.com/photo-1655895176036-bf1a11326e5c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Burger" className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold mt-3 sm:mt-4">Burger</h3>
                    <p className="text-gray-500 text-sm mt-2">10 Items</p>
                </div>

                <div className="bg-white p-3 sm:p-5 lg:p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://images.unsplash.com/photo-1627042633145-b780d842ba45?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Pasta" className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold mt-3 sm:mt-4">Pasta</h3>
                    <p className="text-gray-500 text-sm mt-2">8 Items</p>
                </div>

                <div className="bg-white p-3 sm:p-5 lg:p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300" alt="Sandwich" className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold mt-3 sm:mt-4">Sandwich</h3>
                    <p className="text-gray-500 text-sm mt-2">6 Items</p>
                </div>

                <div className="bg-white p-3 sm:p-5 lg:p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300" alt="Drinks" className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold mt-3 sm:mt-4">Drinks</h3>
                    <p className="text-gray-500 text-sm mt-2">9 Items</p>
                </div>

            </div>
        </section>
    );
}

export default Categories;
