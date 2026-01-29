import React from "react";

function Gallery() {
  const Images = [
    { src: "Ameer.jpg", alt: "Principal" },
    { src: "Girl.jpg", alt: "" },
    { src: "Sports.jpg", alt: "Sports" },
    { src: "MeeladRally.jpg", alt: "Meelad Rally" },
    { src: "Badr.webp", alt: "Badr" },
    { src: "meelad.jpg", alt: "Meelad" },
  ];

  return (
    <div className="w-full px-4 md:px-12 py-10 bg-gray-100">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
        Our Gallery
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Images.map((image, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-xl shadow-lg group"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <p className="text-white text-lg font-semibold">{image.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
