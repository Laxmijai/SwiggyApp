import { useSelector } from "react-redux";
import { Link } from "react-router"; // Use react-router-dom for web apps

export default function RestHeader() {
  const counter = useSelector((state) => state.cartslice.count);

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-lg">
      <div className="container mx-auto max-w-7xl py-4 px-8 flex justify-between items-center">
        {/* Logo/Brand */}
        <div className="flex items-center space-x-2">
          {/* Using a better, more swiggy-like logo text style */}
          <Link to="/" className="text-2xl font-bold text-orange-500 hover:text-orange-600 transition-colors">
            Swiggy
          </Link>
        </div>

        {/* Navigation Links */}
        <nav>
          <ul className="flex items-center space-x-6">
            <li>
              <Link to="/about" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/checkout" className="flex items-center space-x-2 bg-gray-100 text-gray-800 py-2 px-4 rounded-full hover:bg-gray-200 transition-colors">
                {/* Shopping Cart Icon (can use an actual icon library like react-icons) */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 12.14a2 2 0 0 0 2 1.86h8.64a2 2 0 0 0 2-1.86L23 6H6" />
                </svg>
                {/* Cart Text with a more refined look */}
                <span className="font-semibold">Cart</span>
                <span className="text-xs text-white bg-orange-500 rounded-full w-5 h-5 flex items-center justify-center">
                  {counter}
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}