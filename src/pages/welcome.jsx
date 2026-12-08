
import { useState } from "react";

function Welcome() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);


const menuItems = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    category: "Indian",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
    description: "Creamy paneer cooked in rich tomato gravy.",
    price: 250,
  },
  {
    id: 2,
    name: "Dal Tadka",
    category: "Indian",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    description: "Yellow lentils tempered with aromatic spices.",
    price: 180,
  },
  {
    id: 3,
    name: "Shahi Paneer",
    category: "Indian",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600",
    description: "Delicious paneer in a rich creamy gravy.",
    price: 240,
  },
  {
    id: 4,
    name: "Veg Thali",
    category: "Indian",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600",
    description: "A complete meal with delicious Indian dishes.",
    price: 220,
  },
  {
    id: 5,
    name: "Masala Dosa",
    category: "South Indian",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
    description: "Crispy dosa filled with spicy potato masala.",
    price: 120,
  },
  {
    id: 6,
    name: "Idli Sambar",
    category: "South Indian",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600",
    description: "Soft idlis served with hot sambar.",
    price: 90,
  },
  {
    id: 7,
    name: "Medu Vada",
    category: "South Indian",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    description: "Crispy South Indian lentil fritters.",
    price: 80,
  },
  {
    id: 8,
    name: "Uttapam",
    category: "South Indian",
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=600",
    description: "Soft uttapam topped with fresh vegetables.",
    price: 110,
  },
  {
    id: 9,
    name: "Veg Manchurian",
    category: "Chinese",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
    description: "Crispy vegetable balls tossed in spicy sauce.",
    price: 170,
  },
  {
    id: 10,
    name: "Hakka Noodles",
    category: "Chinese",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600",
    description: "Stir-fried noodles with fresh vegetables.",
    price: 160,
  },
  {
    id: 11,
    name: "Fried Rice",
    category: "Chinese",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
    description: "Flavorful fried rice with fresh vegetables.",
    price: 150,
  },
  {
    id: 12,
    name: "Spring Rolls",
    category: "Chinese",
    image: "https://images.unsplash.com/photo-1548507200-1d1f6c5e3b6d?w=600",
    description: "Crunchy rolls stuffed with vegetables.",
    price: 130,
  },
  {
    id: 13,
    name: "Margherita Pizza",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    description: "Classic pizza with cheese and tomato.",
    price: 220,
  },
  {
    id: 14,
    name: "White Sauce Pasta",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    description: "Creamy white sauce pasta with herbs.",
    price: 200,
  },
  {
    id: 15,
    name: "Red Sauce Pasta",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600",
    description: "Italian pasta tossed in tangy red sauce.",
    price: 190,
  },
  {
    id: 16,
    name: "Garlic Bread",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=600",
    description: "Toasted bread with garlic and herbs.",
    price: 120,
  },
  {
    id: 17,
    name: "Veg Burger",
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    description: "Delicious veggie burger with fresh toppings.",
    price: 140,
  },
  {
    id: 18,
    name: "French Fries",
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
    description: "Golden crispy fries with seasoning.",
    price: 100,
  },
  {
    id: 19,
    name: "Veg Sandwich",
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    description: "Fresh vegetable sandwich with delicious filling.",
    price: 110,
  },
  {
    id: 20,
    name: "Cheese Pizza",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    description: "Loaded cheese pizza with a crispy crust.",
    price: 280,
  },
];

  const categories = [
    "All",
    "Indian",
    "South Indian",
    "Chinese",
    "Italian",
    "Fast Food",
  ];

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter(
          (item) => item.category === activeCategory
        );

  // Add item to cart
  const addToCart = (item) => {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return previousCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...previousCart, { ...item, quantity: 1 }];
    });

    setShowCart(true);
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-orange-50">

      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white shadow-md px-6 md:px-12 py-5 flex justify-between items-center">

        <h1 className="text-3xl font-extrabold text-orange-600 italic">
          Royal Bites 👑
        </h1>

        <div className="flex items-center gap-5 md:gap-8 font-semibold text-gray-700">

          <a href="#home" className="hover:text-orange-600">
            Home
          </a>

          <a href="#menu" className="hover:text-orange-600">
            Our Menu
          </a>

          <button
            onClick={() => setShowCart(!showCart)}
            className="relative bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition"
          >
            🛒 Cart

            {totalItems > 0 && (
              <span className="ml-2 bg-white text-orange-600 rounded-full px-2 py-1 text-xs">
                {totalItems}
              </span>
            )}
          </button>

        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative text-center py-24 md:py-32 px-6 bg-gradient-to-br from-orange-100 via-amber-50 to-orange-200"
      >

        <p className="text-orange-600 font-bold tracking-widest mb-5">
          WELCOME TO ROYAL BITES
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold text-orange-800">
          Taste The Royal
          <span className="block text-orange-500 mt-3">
            Experience!
          </span>
        </h1>

        <p className="text-gray-600 text-lg md:text-xl mt-7 max-w-2xl mx-auto">
          Enjoy delicious food, unforgettable flavors and
          a dining experience made just for you.
        </p>

        <a
          href="#menu"
          className="inline-block mt-9 bg-orange-500 text-white px-9 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-orange-600 hover:scale-105 transition-all"
        >
          Explore Our Menu →
        </a>

      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 px-6 md:px-12">

        <div className="text-center mb-12">

          <p className="text-orange-500 font-bold tracking-widest">
            DISCOVER OUR FOOD
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold text-orange-700 mt-3 italic">
            Our Special Menu
          </h2>

          <p className="text-gray-500 text-lg mt-4">
            Delicious flavors, unforgettable experiences!
          </p>

        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-orange-500 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-orange-100"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Food Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">

          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl shadow-lg overflow-hidden text-center group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              <div className="overflow-hidden bg-orange-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-60 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6">

                <span className="text-sm font-semibold text-orange-500">
                  {item.category}
                </span>

                <h3 className="text-xl font-bold text-gray-800 mt-2 group-hover:text-orange-600 transition">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-sm mt-3 min-h-10">
                  {item.description}
                </p>

                <div className="flex justify-between items-center mt-6">

                  <span className="text-2xl font-bold text-orange-600">
                    ₹{item.price}
                  </span>

                  <button
                    onClick={() => addToCart(item)}
                    className="bg-orange-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 transition-all duration-300"
                  >
                    Order Now
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>

      </section>

      {/* Cart Section */}
      {showCart && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">

          <div className="bg-white w-full sm:max-w-md h-full overflow-y-auto p-6 shadow-2xl">

            <div className="flex justify-between items-center mb-8">

              <h2 className="text-3xl font-bold text-orange-600">
                Your Cart 🛒
              </h2>

              <button
                onClick={() => setShowCart(false)}
                className="text-3xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>

            </div>

            {cart.length === 0 ? (
              <div className="text-center mt-20">

                <p className="text-6xl">🍽️</p>

                <p className="text-xl text-gray-500 mt-5">
                  Your cart is empty!
                </p>

              </div>
            ) : (
              <div>

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 items-center border-b py-5"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />

                    <div className="flex-1">

                      <h3 className="font-bold text-gray-800">
                        {item.name}
                      </h3>

                      <p className="text-orange-600 font-semibold">
                        ₹{item.price}
                      </p>

                      <div className="flex items-center gap-4 mt-2">

                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="bg-orange-100 px-3 py-1 rounded-lg"
                        >
                          -
                        </button>

                        <span className="font-bold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="bg-orange-100 px-3 py-1 rounded-lg"
                        >
                          +
                        </button>

                      </div>

                    </div>

                  </div>
                ))}

                <div className="mt-8 border-t pt-6">

                  <div className="flex justify-between text-xl font-bold">
                    <span>Total Amount</span>
                    <span className="text-orange-600">
                      ₹{totalPrice}
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      alert("Your cart is ready! Checkout functionality will be added next.")
                    }
                    className="w-full bg-orange-500 text-white py-4 rounded-full font-bold mt-6 hover:bg-orange-600 transition"
                  >
                    Proceed to Checkout
                  </button>

                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-orange-900 text-white text-center py-10 px-6">

        <h2 className="text-3xl font-extrabold italic">
          Royal Bites 👑
        </h2>

        <p className="mt-4 text-orange-100">
          Taste the Royal Experience!
        </p>

        <p className="mt-6 text-sm text-orange-200">
          © 2026 Royal Bites. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default Welcome;
