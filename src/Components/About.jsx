
function About() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-0">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-6">
          About Our School
        </h1>

        {/* Intro paragraph */}
        <p className="text-center text-gray-600 text-lg md:text-xl max-w-3xl mx-auto mb-12 text-justify">
          Welcome to <span className="font-semibold text-blue-600">Yaseen English School Seri Khawaja</span>, where we nurture young minds,
          inspire curiosity, and empower students to achieve their full potential. Our tradition of excellence combines
          academics, creativity, and community engagement.
        </p>

        {/* Mission & Values cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 text-base md:text-lg">
              To provide a safe and inspiring learning environment that encourages curiosity, critical thinking, and lifelong learning.
            </p>
          </div>

          {/* Values */}
          <div className="bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Values</h2>
            <ul className="list-disc list-inside text-gray-600 text-base md:text-lg space-y-2">
              <li>Academic Excellence</li>
              <li>Creativity and Innovation</li>
              <li>Integrity and Respect</li>
              <li>Community Engagement</li>
              <li>Inclusivity and Diversity</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
