import { PROGRAM_TIERS } from "../constants/data";

function Programs() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Our Math Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive math education programs designed to build confidence and excellence in young minds.
          </p>
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROGRAM_TIERS.map((program) => (
            <div
              key={program.id}
              className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                program.highlight ? "border-4 border-purple-300" : ""
              }`}
            >
              {/* Header with gradient */}
              <div
                className={`bg-linear-to-r ${program.color} p-6 text-white text-center`}
              >
                <div className="text-5xl mb-3">{program.icon}</div>
                <h3 className="text-2xl font-bold">{program.title}</h3>
              </div>

              {/* Content */}
              <div className="p-6 bg-white">
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-600">{program.ageRange}</p>
                  <p className="text-sm text-gray-500">Duration: {program.duration}</p>
                </div>

                <p className="text-gray-700 mb-6 font-medium">
                  {program.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600 text-sm">
                      <span className="text-pink-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg ${
                    program.highlight
                      ? `bg-linear-to-r ${program.color} text-white hover:scale-105`
                      : `border-2 border-gray-300 text-gray-700 hover:border-gray-400`
                  }`}
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Programs;
