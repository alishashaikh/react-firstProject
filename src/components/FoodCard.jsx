import React from 'react'

function FoodCards() {
    var foods = [
        {
            name: "Chicken Biryani",
            price: "Rs. 350",
            category: "Pakistani Food",
            image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
            rating: "4.9"
        },
        {
            name: "Zinger Burger",
            price: "Rs. 550",
            category: "Fast Food",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
            rating: "4.8"
        },
        {
            name: "Chicken Shawarma",
            price: "Rs. 300",
            category: "Street Food",
            image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500",
            rating: "4.7"
        },
        {
            name: "French Fries",
            price: "Rs. 250",
            category: "Snacks",
            image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
            rating: "4.6"
        },
        {
            name: "Chicken Pizza",
            price: "Rs. 900",
            category: "Fast Food",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
            rating: "4.9"
        },
        {
            name: "Creamy Pasta",
            price: "Rs. 650",
            category: "Italian Food",
            image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
            rating: "4.8"
        }
    ];

    return (
        <section id= "food-cards" className="px-4 sm:px-6 md:px-10 lg:px-16 py-12 sm:py-16 lg:py-20 bg-orange-50">

            <div className="text-center mb-8 sm:mb-12">
                <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                    Our Food Collection
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
                    Explore Our <span className="text-orange-500">Food Items</span>
                </h2>

                <p className="text-gray-600 mt-4">
                    Find your favorite food and enjoy every bite.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">

                {foods.map(function(food, index) {
                    return (
                        <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">

                            <img
                                src={food.image}
                                alt={food.name}
                                className="w-full h-48 sm:h-56 object-cover"
                            />

                            <div className="p-4 sm:p-6">

                                <p className="text-orange-500 text-sm font-medium">
                                    {food.category}
                                </p>

                                <div className="flex justify-between items-center mt-2">
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                                        {food.name}
                                    </h3>

                                    <span className="text-yellow-500 font-semibold">
                                        ★ {food.rating}
                                    </span>
                                </div>

                                <div className="flex flex-wrap justify-between items-center gap-3 mt-5">
                                    <span className="text-orange-500 text-xl font-bold">
                                        {food.price}
                                    </span>

                                    <button className="bg-orange-500 text-white px-4 sm:px-5 py-2 rounded-full text-sm sm:text-base hover:bg-orange-600 transition">
                                        Add to Cart +
                                    </button>
                                </div>

                            </div>
                        </div>
                    );
                })}

            </div>
        </section>
    );
}

export default FoodCards;
