
function Categories() {
    return (
        <section className="px-8 md:px-16 py-20 bg-orange-50">

            <div className="text-center mb-12">
                <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                    Our Categories
                </span>

                <h2 className="text-4xl font-bold text-gray-900 mt-3">
                    Explore Our <span className="text-orange-500">Menu</span>
                </h2>

                <p className="text-gray-600 mt-4">
                    Choose from a variety of delicious food categories.
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">

                <div className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300" alt="Pizza" className="w-28 h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-xl font-bold mt-4">Pizza</h3>
                    <p className="text-gray-500 text-sm mt-2">12 Items</p>
                </div>

                <div className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300" alt="Burger" className="w-28 h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-xl font-bold mt-4">Burger</h3>
                    <p className="text-gray-500 text-sm mt-2">10 Items</p>
                </div>

                <div className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://images.unsplash.com/photo- pasta" alt="Pasta" className="w-28 h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-xl font-bold mt-4">Pasta</h3>
                    <p className="text-gray-500 text-sm mt-2">8 Items</p>
                </div>

                <div className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300" alt="Sandwich" className="w-28 h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-xl font-bold mt-4">Sandwich</h3>
                    <p className="text-gray-500 text-sm mt-2">6 Items</p>
                </div>

                <div className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-2 transition">
                    <img src="https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300" alt="Drinks" className="w-28 h-28 object-cover rounded-full mx-auto" />
                    <h3 className="text-xl font-bold mt-4">Drinks</h3>
                    <p className="text-gray-500 text-sm mt-2">9 Items</p>
                </div>

            </div>
        </section>
    );
}

export default Categories;
