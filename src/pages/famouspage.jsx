function FamousPage() {
  const dishes = [
    {
      name: "Chicken Biryani",
      price: "₹250",
      description: "Delicious aromatic biryani with tender chicken.",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500"
    },
    {
      name: "Paneer Butter Masala",
      price: "₹200",
      description: "Creamy paneer curry with rich Indian spices.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      name: "Masala Dosa",
      price: "₹120",
      description: "Crispy dosa served with potato masala.",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
    },
    {
      name: "Pizza",
      price: "₹300",
      description: "Cheesy pizza topped with fresh vegetables.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    }
  ];

  return (
    <div className="bg-orange-50 py-16 px-6">
      <h1 className="text-4xl font-bold text-center text-orange-600 mb-3">
        Our Famous Dishes
      </h1>

      <p className="text-center text-gray-600 mb-10">
        Taste the delicious food made with love!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {dishes.map((dish, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
          >
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-52 object-cover"
            />

            <div className="p-5">
              <h2 className="text-xl font-bold text-gray-800">
                {dish.name}
              </h2>

              <p className="text-gray-500 text-sm my-3">
                {dish.description}
              </p>

              <div className="flex justify-between items-center">
                <span className="text-orange-600 font-bold text-xl">
                  {dish.price}
                </span>

                <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FamousPage;