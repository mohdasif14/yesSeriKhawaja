import React from 'react';

function Admissions() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-0">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-6">
          Admissions
        </h1>

        {/* Intro */}
        <p className="text-center text-gray-600 text-lg md:text-xl max-w-3xl mx-auto mb-12">
          We welcome students from all backgrounds to join <span className="font-semibold text-blue-600">Yes Seri Khawaja</span>. 
          Our admissions process is simple, transparent, and designed to help you understand if our school is the right fit.
        </p>

        {/* Admissions steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Step 1: Inquiry</h2>
            <p className="text-gray-600 text-base">
              Fill out our online inquiry form to get detailed information about programs, fees, and schedules.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Step 2: Application</h2>
            <p className="text-gray-600 text-base">
              Complete the application form with student details, previous school records, and any required documents.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Step 3: Admission & Orientation</h2>
            <p className="text-gray-600 text-base">
              Attend an interview or assessment if required. Once accepted, join our orientation program to get started.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Admissions;
