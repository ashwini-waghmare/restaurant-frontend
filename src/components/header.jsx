
function Header() {
  return (
    <header className="bg-gradient-to-r from-gray-950 via-gray-800 to-gray-950 text-white px-6 py-5 flex flex-col md:flex-row justify-between items-center shadow-xl sticky top-0 z-50">

      {/* Logo / Name */}
      <h2 className="text-3xl font-extrabold italic text-orange-400 hover:text-orange-300 transition-all duration-300 cursor-pointer">
        Ashwini Waghmare
      </h2>

      {/* Navigation */}
      <nav className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 mt-5 md:mt-0">

        <a
          href="/home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-white text-lg font-semibold px-4 py-2 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300"
        >
          Home
        </a>

        <a
          href="/signup"
          className="text-white text-lg font-semibold px-4 py-2 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300"
        >
          Signup
        </a>

        <a
          href="/login"
          className="text-white text-lg font-semibold px-4 py-2 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300"
        >
          Login
        </a>

      </nav>
    </header>
  );
}

export default Header;
