import React from 'react';

function StudentsLife() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-6">
          Student Life
        </h1>

        <p className="text-center text-gray-600 text-lg max-w-3xl mx-auto mb-12">
          Life at <span className="font-semibold text-blue-600">Yaseen English School</span> goes beyond the classroom,
          offering students opportunities to explore sports, arts, events, and leadership in a vibrant environment.
        </p>

        {/* Image Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Sports */}
          <div className="relative group rounded-xl overflow-hidden shadow-lg">
            <img
              src="SportsDay.jpg"
              alt="Sports at Yaseen English School"
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute bottom-0 p-6 text-white">
              <h3 className="text-2xl font-semibold mb-2">Sports & Fitness</h3>
              <p className="text-sm">
                Physical education and sports activities that build teamwork, discipline, and a healthy lifestyle.
              </p>
            </div>
          </div>

          {/* Arts */}
          <div className="relative group rounded-xl overflow-hidden shadow-lg">
            <img
              src="Arts.jpg"
              alt="Arts at Yaseen English School"
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute bottom-0 p-6 text-white">
              <h3 className="text-2xl font-semibold mb-2">Arts & Creativity</h3>
              <p className="text-sm">
                Encouraging artistic expression through drawing, music, dance, and creative activities.
              </p>
            </div>
          </div>

          {/* Events */}
          <div className="relative group rounded-xl overflow-hidden shadow-lg">
            <img
              src="Indi.jpg"
              alt="School Events"
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute bottom-0 p-6 text-white">
              <h3 className="text-2xl font-semibold mb-2">Events & Celebrations</h3>
              <p className="text-sm">
                Cultural programs, annual day celebrations, and festivals that create joyful memories.
              </p>
            </div>
          </div>

          {/* Leadership */}
          <div className="relative group rounded-xl overflow-hidden shadow-lg">
            <img
              src="leadership.jpg"
              alt="Student Leadership"
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute bottom-0 p-6 text-white">
              <h3 className="text-2xl font-semibold mb-2">Leadership & Values</h3>
              <p className="text-sm">
                Building responsibility and confidence through student leadership and value-based programs.
              </p>
            </div>
          </div>

          {/* Clubs */}
          <div className="relative group rounded-xl overflow-hidden shadow-lg">
            <img
              src="values.jpg"
              alt="School Clubs"
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute bottom-0 p-6 text-white">
              <h3 className="text-2xl font-semibold mb-2">Clubs & Activities</h3>
              <p className="text-sm">
                Clubs that encourage teamwork, communication, and hands-on learning experiences.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default StudentsLife;
