import { STATISTICS } from "../constants/data";

function ImpactStats() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-blue-500 to-purple-500 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STATISTICS.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 bg-white/10 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
            >
              <div className="text-6xl font-bold mb-3 text-white">
                {stat.number}
              </div>
              <p className="text-2xl font-semibold text-white/90">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ImpactStats;
