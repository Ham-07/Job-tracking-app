import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo / About */}
          <div>
            <h2 className="text-2xl font-bold text-white">JobTracker</h2>
            <p className="mt-3 text-sm text-gray-400">
              Track your job applications, stay organized, and manage your career
              with ease.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  to="/add"
                  className="hover:text-white transition-colors duration-200"
                >
                  Add Job
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors duration-200"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <p className="mt-3 text-sm text-gray-400">
              Email:hamzaa0721@gmail.com
            </p>
            <p className="text-sm text-gray-400">Phone: +92 314 0702721</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} JobTracker. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
