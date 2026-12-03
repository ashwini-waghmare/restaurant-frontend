
function FamousPage() {
  const menuItems = [
    {
      name: "Indian Dishes",
      image: "/indian.png",
      description: "Explore a variety of authentic Indian dishes",
      price: "₹199",
    },
    {
      name: "South Indian Dishes",
      image: "/south.png",
      description: "Explore a variety of authentic South Indian dishes",
      price: "₹199",
    },
    {
      name: "Chinese Dishes",
      image: "/chineese.png",
      description: "Explore a variety of authentic Chinese dishes",
      price: "₹199",
    },
    {
      name: "Italian Dishes",
      image: "/italian.png",
      description: "Explore a variety of authentic Italian dishes",
      price: "₹499",
    },
    {
      name: "Maharashtrian Dishes",
      image: "/maharashtrian.png",
      description: "Explore a variety of authentic Maharashtrian dishes",
      price: "₹499",
    },
    {
      name: "Fast Food",
      image: "/fastfood.png",
      description: "Explore a variety of authentic Fast Food",
      price: "₹499",
    },
  ];

  return (
    <div className="bg-orange-50 py-14 px-6">

      <h2 className="text-5xl md:text-6xl font-extrabold text-center italic text-orange-600">
        Our Famous Dishes
      </h2>

      <p className="text-center text-gray-600 text-lg mt-4 mb-12">
        Delicious flavors, unforgettable experiences!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {menuItems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg overflow-hidden text-center group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >

            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="p-6">

              <h2 className="text-2xl font-bold text-gray-800 group-hover:text-orange-600 transition">
                {item.name}
              </h2>

              <p className="text-gray-500 text-base mt-3">
                {item.description}
              </p>

              <div className="flex justify-between items-center mt-6">

                <span className="text-2xl font-bold text-orange-600">
                  {item.price}
                </span>

                <button className="bg-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 transition-all duration-300">
                  Explore Now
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
