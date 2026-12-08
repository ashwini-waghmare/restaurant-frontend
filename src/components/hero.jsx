import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero relative bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')] bg-cover bg-center bg-no-repeat min-h-screen mt-0 flex items-start justify-center mt-2">

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Hero Content */}
      <div className="hero-content relative z-10 flex flex-col items-center justify-center text-center text-white px-5 pt-0 pb-16 max-w-5xl mx-auto">

        <h1 className="">
          <img src="./banner.png" 
          className="w-full max-w-[800px] h-auto block"
          />
        </h1>

        <p className="text-xl sm:text-2xl md:text-3xl font-bold mt-4text-orange-300">
          Enjoy the best food in town!
        </p>

        <p className="text-lg sm:text-xl md:text-2xl font-semibold mt-5">
          Good food. Good mood. Great memories!
        </p>

        <p className="text-lg sm:text-xl md:text-2xl font-semibold mt-4">
          Your seat at the table is waiting for you!
        </p>

        <p className="text-lg sm:text-xl md:text-2xl font-semibold mt-4">
          We don't just cook food; we create edible art!
        </p>

        <p className="text-lg sm:text-xl md:text-2xl font-semibold mt-4">
          Craving something delicious? We've got you covered!
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-12">

          <button
            onClick={() => {
              document.getElementById("menu-section")?.scrollIntoView({
                behavior: "smooth",
              })
            }}
            className="bg-orange-500 hover: bg-orange-600 text-white font-bold py-4 px-8 rounded-full shadow-xl hover:scale-110 hover:shadow-orange-500/40 transition-all duration-300 w-64"
          >
            Explore our menu
          </button>

          <button
            onClick={() => navigate("/famouspage")}
            className="bg-white hover:bg-orange-500 text-orange-600 hover:text-white font-bold py-4 px-8 rounded-full shadow-xl hover:scale-110 transition-all duration-300 w-64"
          >
            Explore Our Famous Food Dishesh
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;
