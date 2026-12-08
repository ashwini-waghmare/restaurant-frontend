
function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Hero Section */}
      <section
        className="relative h-[420px] flex items-center justify-center text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80')"
        }}
      >
        <div className="px-5">
          <p className="text-orange-400 uppercase tracking-[5px] mb-4">
            Welcome to
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold text-orange-500 mb-5">
            Royal Bites
          </h1>

          <p className="text-lg md:text-xl text-gray-200">
            Where Every Bite Feels Royal
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-orange-400 uppercase tracking-widest mb-3">
              Discover Our Story
            </p>

            <h2 className="text-4xl font-bold mb-6">
              More Than Just Food,
              <span className="text-orange-500"> It's an Experience!</span>
            </h2>

            <p className="text-gray-300 leading-8 mb-5">
              Welcome to Royal Bites, where delicious food meets
              unforgettable experiences. We believe that every meal
              should be special and every guest deserves a royal
              dining experience.
            </p>

            <p className="text-gray-300 leading-8">
              From authentic Indian flavours to mouth-watering
              delicacies, we bring you a wonderful variety of dishes
              prepared with love, passion and fresh ingredients.
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
              alt="Royal Bites Restaurant"
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>

        </div>
      </section>

      {/* Our Values */}
      <section className="bg-gray-900 py-20 px-6">

        <div className="text-center mb-14">
          <p className="text-orange-400 tracking-widest uppercase mb-3">
            What Makes Us Special
          </p>

          <h2 className="text-4xl font-bold">
            Why Choose <span className="text-orange-500">Royal Bites?</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-gray-800 p-8 rounded-2xl text-center hover:-translate-y-2 transition duration-300">
            <div className="text-5xl mb-5">🍽️</div>
            <h3 className="text-2xl font-bold text-orange-400 mb-4">
              Delicious Food
            </h3>
            <p className="text-gray-300 leading-7">
              Enjoy delicious dishes prepared with care and passion
              to make every meal memorable.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-2xl text-center hover:-translate-y-2 transition duration-300">
            <div className="text-5xl mb-5">🌿</div>
            <h3 className="text-2xl font-bold text-orange-400 mb-4">
              Fresh Ingredients
            </h3>
            <p className="text-gray-300 leading-7">
              We focus on fresh ingredients and wonderful flavours
              in every dish we serve.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-2xl text-center hover:-translate-y-2 transition duration-300">
            <div className="text-5xl mb-5">👑</div>
            <h3 className="text-2xl font-bold text-orange-400 mb-4">
              Royal Experience
            </h3>
            <p className="text-gray-300 leading-7">
              Experience warm hospitality and a welcoming atmosphere
              with every visit.
            </p>
          </div>

        </div>
      </section>

      {/* Closing Section */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Every Meal Has a <span className="text-orange-500">Story!</span>
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto leading-8">
          At Royal Bites, we don't just serve food.
          We create moments, celebrate flavours and bring people
          together. Come hungry, leave happy!
        </p>

        <p className="text-orange-400 text-2xl font-bold mt-8 italic">
          Royal Bites – Taste the Royal Difference.
        </p>
      </section>

    </div>
  );
}

export default AboutUs;
