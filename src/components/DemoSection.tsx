import { DEMO_FEATURES } from "../constants/data";

function DemoSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            What's in Your FREE Demo? 🎁
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the magic of Math Ignitia with our comprehensive demo session
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DEMO_FEATURES.map((feature, index) => (
            <div
              key={index}
              className="bg-linear-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl mb-4 text-center">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-10 py-4 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 text-lg">
            Start The Magic! ✨
          </button>
        </div>
      </div>
    </section>
  );
}

export default DemoSection;
