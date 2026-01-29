function Facilities() {
  const facilities = [
    {
      title: "English Medium School",
      desc: "English medium curriculum focused on communication and academic excellence.",
      img: "EnglishMed.png"
    },
    {
      title: "Special Kerala Teachers",
      desc: "Experienced Kerala teachers providing strong foundation and quality education.",
      img: "Kerala.png"
    },
    {
      title: "Computer Lab",
      desc: "Modern computer lab to develop digital skills in students.",
      img: "ComputerLab.png"
    },
    {
      title: "Library",
      desc: "Well-stocked library that encourages reading and self-learning.",
      img: "Library.png"
    },
    {
      title: "Playground",
      desc: "Spacious playground for sports, fitness, and outdoor activities.",
      img: "Playground.png"
    },
    {
      title: "Digital KG Class",
      desc: "Smart digital classrooms specially designed for KG students.",
      img: "DigitalClass.png"
    },
    {
      title: "School Bus Available",
      desc: "Safe and reliable school transportation facility.",
      img: "SchoolBus.png"
    }
  ];

  return (
    <section className="w-full bg-gray-50 py-12 px-5">
      <h2 className="text-3xl font-bold text-center text-[#2a1b63] mb-10">
        Our Facilities
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {facilities.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-50 object-cover"
            />

            {/* Content */}
            <div className="p-5">
              <h3 className="text-xl font-semibold text-[#2a1b63] mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Facilities;
