import { Card, Stat } from "../components/shared/Layout";
import { TEAM_MEMBERS, CORE_VALUES, STATISTICS } from "../constants/data";

function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* About Header */}
      <section className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">About Math Ignita</h1>
          <p className="text-xl text-blue-100">
            Transforming Mathematics Education Globally
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To provide world-class mathematics education that empowers students to excel in their academic pursuits and develop a deep love for the subject. We believe that every student has the potential to master mathematics when taught with passion and clarity.
              </p>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To become a global leader in personalized mathematics education, creating a community where students feel confident, supported, and motivated to achieve their dreams. We envision a world where mathematics anxiety is replaced with enthusiasm and mastery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((value, idx) => (
              <Card key={idx} className="bg-gray-50 text-center">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <Card
                key={member.id}
                className="overflow-hidden"
              >
                <div className="bg-linear-to-br from-blue-600 to-purple-600 h-32 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
                    {member.image}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-4">{member.role}</p>
                  <p className="text-gray-600 mb-6">{member.bio}</p>
                  <div className="space-y-2">
                    {member.achievements.map((achievement, idx) => (
                      <p key={idx} className="text-sm text-gray-700 flex items-center">
                        <span className="text-green-500 mr-2">✓</span>
                        {achievement}
                      </p>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Our Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {STATISTICS.map((stat, idx) => (
              <Card key={idx} className="text-center">
                <Stat number={stat.number} label={stat.label} />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Why Choose Math Ignita?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Expert Instructors",
                description: "Trained educators with years of experience in competitive exam preparation",
              },
              {
                title: "Personalized Learning",
                description: "Customized study plans tailored to each student's needs and goals",
              },
              {
                title: "Proven Results",
                description: "98% success rate with consistently improving student grades",
              },
              {
                title: "24/7 Support",
                description: "Round-the-clock doubt clearing and academic guidance",
              },
              {
                title: "Interactive Classes",
                description: "Engaging live sessions with real-time interaction and feedback",
              },
              {
                title: "Affordable Pricing",
                description: "Quality education at competitive rates with flexible payment options",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-linear-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                    {idx + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
