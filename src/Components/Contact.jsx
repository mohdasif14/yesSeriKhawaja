function Contact() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-0">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-6">
          Contact Us
        </h1>

        {/* Intro */}
        <p className="text-center text-gray-600 text-lg md:text-xl max-w-3xl mx-auto mb-12">
          Have questions or need more information? Reach out to <span className="font-semibold text-blue-600">YES Seri Khawaja</span> and our team will get back to you promptly.
        </p>

        {/* Grid: Contact Details + Form */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Address</h2>
              <p className="text-gray-600">Seri Khawaja, District Poonch, JK, 185121</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Phone</h2>
              <p className="text-gray-600">(+91)-6006502086</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Email</h2>
              <p className="text-gray-600">yesserikhawaja@gmail.com</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Office Hours</h2>
              <p className="text-gray-600">Monday - Saturday: 8:00 AM - 3:00 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-white p-8 rounded-xl shadow space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1" htmlFor="name">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Your Email"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                className="w-full border border-gray-300 rounded-lg p-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Your Message"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
