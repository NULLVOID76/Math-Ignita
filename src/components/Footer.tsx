function Footer() {
  return (
    <footer className="bg-linear-to-b from-pink-50 to-purple-50 text-gray-800 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600 mb-2">
              Math Ignitia
            </h3>
            <p className="text-gray-600">Global Math Education for Growing Young Minds</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Programs</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#programs" className="hover:text-blue-600 transition-colors">Abacus Training</a></li>
              <li><a href="#programs" className="hover:text-blue-600 transition-colors">Vedic Math</a></li>
              <li><a href="#programs" className="hover:text-blue-600 transition-colors">Mental Math</a></li>
              <li><a href="#programs" className="hover:text-blue-600 transition-colors">Conceptual Math</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="/contact" className="hover:text-blue-600 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
            <p className="text-gray-600">Email: hello@mathignitia.com</p>
            <p className="text-gray-600 mt-2">Follow us on social media for tips & tricks! 🌟</p>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="text-2xl hover:scale-125 transition-transform">📘</a>
              <a href="#" className="text-2xl hover:scale-125 transition-transform">📷</a>
              <a href="#" className="text-2xl hover:scale-125 transition-transform">🎥</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-600">
            <p>&copy; 2025 Math Ignitia. All rights reserved. ✨</p>
            <p className="mt-4 md:mt-0">Made with ❤️ for young mathematicians</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
