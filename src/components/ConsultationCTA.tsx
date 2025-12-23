function ConsultationCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-pink-50 to-purple-50">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Not sure which program fits your child?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Schedule a free consultation to find the perfect math journey.
          </p>
          <button className="px-10 py-4 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 text-lg">
            Book Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}

export default ConsultationCTA;
