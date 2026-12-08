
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
    <div id="menu-section">
      <div className="bg-[#080d18] py-14 px-6 mt-2">

        <p className="text-center text-[#d69b36] uppercase tracking-[0.4em] text-sm font-semibold mb-4">
          Discover Our Specialties
        </p>

        <h2 className="text-5xl md:text-6xl font-extrabold text-center italic text-[#e6aa43]">
          Visit Our Dishes
        </h2>

        <p className="text-center text-gray-400 text-lg mt-4 mb-14">
          Delicious flavors, unforgettable experiences!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">

          {menuItems.map((item, index) => (
            <div
              key={index}
              className="bg-[#111827] rounded-3xl border border-[#493b2b] shadow-xl overflow-hidden text-center group hover:shadow-2xl hover:shadow-[#d69b36]/10 hover:-translate-y-2 hover:border-[#d69b36] transition-all duration-300"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6">

                <h2 className="text-2xl font-bold text-white group-hover:text-[#e6aa43] transition">
                  {item.name}
                </h2>

                <p className="text-gray-400 text-base mt-3">
                  {item.description}
                </p>

                <div className="flex justify-between items-center mt-6">

                  <span className="text-2xl font-bold text-[#e6aa43]">
                    {item.price}
                  </span>

                  <button className="bg-gradient-to-r from-[#bd8731] to-[#e8b956] text-[#10131b] px-6 py-2 rounded-full font-semibold hover:brightness-110 hover:scale-105 transition-all duration-300">
                    Explore Now
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default FamousPage;
