
function Footer() {
  return (
    <footer className="mt-2 bg-gradient-to-r from-gray-950 via-gray-800 to-gray-950 text-white mt-8 pt-12 pb-6 px-6">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 text-center">

        {/* Restaurant Name */}
        <div>
          <h2 className="text-3xl font-bold mb-4 text-amber-400 italic hover:text-orange-300 transition duration-300">
            Ashwini Waghmare
          </h2>

          <p className="text-sm text-gray-300 leading-7">
            Delicious Food, Happy Moments.
            <br />
            Taste the Love in Every Bite!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-bold mb-5 text-amber-400">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <a href="/" className="text-gray-300 hover:text-orange-400 transition duration-300">
                Home
              </a>
            </li>

            <li>
              <a href="/menu" className="text-gray-300 hover:text-orange-400 transition duration-300">
                Menu
              </a>
            </li>

            <li>
              <a href="/contact" className="text-gray-300 hover:text-orange-400 transition duration-300">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-2xl font-bold mb-5 text-amber-400">
            Contact Us
          </h3>

          <div className="space-y-3 text-gray-300 text-sm">
            <p className="hover:text-orange-400 transition duration-300">
              📍 Visit Our Restaurant
            </p>

            <p className="hover:text-orange-400 transition duration-300">
              📞 Add Your Phone Number
            </p>

            <p className="hover:text-orange-400 transition duration-300">
              ✉️ Add Your Email Address
            </p>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-600 mt-10 pt-5 text-center">
        <p className="text-gray-400 text-sm">
          © 2026 Ashwini Waghmare. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
