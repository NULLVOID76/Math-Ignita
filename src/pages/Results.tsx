import { Card, Stat } from "../components/shared/Layout";
import { STATISTICS, ACHIEVEMENTS, SUCCESS_STORIES } from "../constants/data";

function Results() {
  return (
    <div className="min-h-screen bg-white">
      {/* Results Header */}
      <section className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">Our Results</h1>
          <p className="text-xl text-blue-100">
            Proven track record of student success and exceptional outcomes
          </p>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {STATISTICS.map((stat, idx) => (
              <Card key={idx} className="text-center">
                <Stat number={stat.number} label={stat.label} />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Board-wise Results */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Exam-wise Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ACHIEVEMENTS.map((achievement, idx) => (
              <div
                key={idx}
                className="bg-linear-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-200"
              >
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600 mb-3">
                  {achievement.count}+
                </div>
                <p className="text-lg font-semibold text-gray-900 mb-2">
                  {achievement.label}
                </p>
                <p className="text-gray-600">{achievement.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Success Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SUCCESS_STORIES.map((story) => (
              <Card
                key={story.id}
                className="hover:shadow-xl"
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-linear-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                    {story.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-gray-900">{story.name}</h3>
                    <p className="text-sm text-gray-500">{story.board}</p>
                  </div>
                </div>

                <div className="flex gap-6 mb-6">
                  <div>
                    <p className="text-sm text-gray-600">Score Achieved</p>
                    <p className="text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
                      {story.score}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Improvement</p>
                    <p className="text-2xl font-bold text-green-600">{story.improvement}</p>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed italic">
                  "{story.story}"
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join Our Success Stories?</h2>
          <p className="text-lg text-blue-100 mb-8">
            Start your journey to mathematical excellence today
          </p>
          <button className="px-10 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition-colors">
            Book Your Free Demo
          </button>
        </div>
      </section>
    </div>
  );
}

export default Results;
