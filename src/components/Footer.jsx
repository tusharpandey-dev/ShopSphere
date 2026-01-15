import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">
            ShopSphere
          </h2>
          <p className="text-sm text-gray-400">
            Your one-stop shop for quality products at the best price.
            Built with React & Redux.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-white">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-semibold mb-3">
            Categories
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">
              Smartphones
            </li>
            <li className="hover:text-white cursor-pointer">
              Laptops
            </li>
            <li className="hover:text-white cursor-pointer">
              Accessories
            </li>
            <li className="hover:text-white cursor-pointer">
              Groceries
            </li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="text-white font-semibold mb-3">
            Connect With Us
          </h3>
          <p className="text-sm text-gray-400 mb-2">
            Email: support@shopsphere.com
          </p>

          <div className="flex gap-4 mt-3">
            <span className="hover:text-white cursor-pointer">
              🌐
            </span>
            <span className="hover:text-white cursor-pointer">
              📘
            </span>
            <span className="hover:text-white cursor-pointer">
              📸
            </span>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} ShopSphere. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
