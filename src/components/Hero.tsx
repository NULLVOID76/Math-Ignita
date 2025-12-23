function Hero() {
  return (
    <section className="relative bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Igniting Young Minds<br/>
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-purple-500">with Math Excellence</span>
            </h1>
            <p className="text-lg text-gray-600">
              Professional math education by <strong>Muskan Gupta</strong> – helping children master <strong>Vedic Math, Abacus, Mental Math</strong>, and build lasting confidence with numbers.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-8 py-3 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
                Book Free Demo
              </button>
              <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-blue-500 hover:text-blue-500 transition-colors duration-300 flex items-center gap-2">
                ▶ Watch Demo
              </button>
            </div>
          </div>

          {/* Right - Calculation Card */}
          <div className="flex justify-center">
            <div className="bg-linear-to-br from-blue-100 to-purple-100 p-12 rounded-3xl shadow-xl w-full max-w-sm">
              <div className="text-center space-y-6">
                <div className="text-5xl font-bold text-gray-800">123</div>
                <div className="text-3xl text-gray-700">×</div>
                <div className="text-5xl font-bold text-gray-800">456</div>
                <div className="border-t-4 border-gray-400 pt-6">
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
                    56,088
                  </div>
                  <p className="text-gray-600 mt-2">Solved in 3 seconds!</p>
                </div>
              </div>
              <div className="mt-8 flex justify-center">
                <span className="bg-pink-200 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold">
                  ✨ Vedic Math Magic
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Stats */}
        <div className="grid grid-cols-3 gap-4 mt-16 pt-12 border-t border-gray-200">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-500">500+</div>
            <p className="text-gray-600 mt-2">Students</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-500">10+</div>
            <p className="text-gray-600 mt-2">Countries</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-pink-500">8+</div>
            <p className="text-gray-600 mt-2">Years</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
