
import React from "react";

function PopularDishes() {
  return (
    <section id="popular-dishes" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-8 sm:mb-12">
          <p className="text-orange-500 font-semibold uppercase tracking-widest">
            Our Specials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
            Popular Dishes
          </h2>
          <p className="text-gray-500 mt-3">
            Taste the delicious food loved by our customers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">

          {/* Biryani Card 1 */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition duration-300">
            <img
              src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600"
              alt="Chicken Biryani"
              className="w-full h-48 sm:h-56 lg:h-60 object-cover"
            />
            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold">Chicken Biryani</h3>
                <span className="text-orange-500 font-bold">Rs. 350</span>
              </div>
              <p className="text-gray-500 mt-3">
                Delicious aromatic rice with spicy chicken and special spices.
              </p>
              <div className="flex flex-wrap justify-between items-center gap-2 mt-5">
                <span className="text-yellow-500">★★★★★ 4.9</span>
                <button className="bg-orange-500 text-white px-4 sm:px-5 py-2 rounded-full text-sm sm:text-base hover:bg-orange-600 transition">
                  Order Now
                </button>
              </div>
            </div>
          </div>

          {/* Biryani Card 2 */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition duration-300">
            <img
              src="https://images.unsplash.com/photo-1736680056325-ba2ade6250a3?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Special Biryani"
              className="w-full h-48 sm:h-56 lg:h-60 object-cover"
            />
            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold">Special Biryani</h3>
                <span className="text-orange-500 font-bold">Rs. 400</span>
              </div>
              <p className="text-gray-500 mt-3">
                Freshly prepared biryani with rich flavors and delicious masala.
              </p>
              <div className="flex flex-wrap justify-between items-center gap-2 mt-5">
                <span className="text-yellow-500">★★★★★ 4.8</span>
                <button className="bg-orange-500 text-white px-4 sm:px-5 py-2 rounded-full text-sm sm:text-base hover:bg-orange-600 transition">
                  Order Now
                </button>
              </div>
            </div>
          </div>

          {/* Pasta Card */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition duration-300">
            <img
              src="https://plus.unsplash.com/premium_photo-1677000666761-ff476a65c8ba?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Creamy Pasta"
              className="w-full h-48 sm:h-56 lg:h-60 object-cover"
            />
            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold">Creamy Pasta</h3>
                <span className="text-orange-500 font-bold">Rs. 550</span>
              </div>
              <p className="text-gray-500 mt-3">
                Creamy and cheesy pasta prepared with fresh ingredients.
              </p>
              <div className="flex flex-wrap justify-between items-center gap-2 mt-5">
                <span className="text-yellow-500">★★★★★ 4.9</span>
                <button className="bg-orange-500 text-white px-4 sm:px-5 py-2 rounded-full text-sm sm:text-base hover:bg-orange-600 transition">
                  Order Now
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default PopularDishes;
