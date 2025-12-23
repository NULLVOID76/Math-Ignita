function AboutMuskan() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Photo Placeholder */}
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-3xl bg-linear-to-br from-blue-100 to-purple-100 flex items-center justify-center text-8xl">
              👩‍🏫
            </div>
          </div>

          {/* Right - Story */}
          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-gray-900">
              From Math Lover to Math Magician! ✨
            </h2>

            {/* Story Cards */}
            <div className="space-y-4">
              <div className="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Muskan Gupta – Your Math Bestie</h3>
                <p className="text-gray-700">
                  With a passion for making math accessible and joyful, Muskan has dedicated her career to empowering young minds across the globe. Her innovative teaching methods combine ancient wisdom with modern techniques to create transformative learning experiences.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🌍</span>
                  <span className="text-lg font-semibold text-gray-800">Impacting 500+ Students Worldwide</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">👨‍👩‍👧</span>
                  <span className="text-lg font-semibold text-gray-800">Serving 10+ Countries Globally</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🎓</span>
                  <span className="text-lg font-semibold text-gray-800">STEM Certified & Experienced</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMuskan;
