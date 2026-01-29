import { useEffect, useState } from "react";

function Home() {
  const Images = [
    { src: "Ameer.jpg" },
    { src: "Girl.jpg" },
    { src: "Sports.jpg" },
    { src: "MeeladRally.jpg" },
    { src: "Badr.webp" },
    { src: "meelad.jpg" },
  ];

  // Clone first image at the end for seamless infinite loop
  const slides = [...Images, Images[0]];

  const [num, setNum] = useState(0);
  const [transition, setTransition] = useState(true); // controls animation

  // ===== AUTO SLIDE =====
  useEffect(() => {
    const interval = setInterval(() => {
      if (num === slides.length - 1) {
        setTransition(false); // disable animation for instant reset
        setNum(0);
      } else {
        setTransition(true); // enable transition
        setNum(num + 1);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [num, slides.length]);

  return (
    <div className="w-full flex flex-col justify-center items-center mt-3 px-3 md:px-10 lg:px-20">

      {/* ===== SLIDER ===== */}
      <div className="w-full overflow-hidden rounded-2xl shadow-lg relative h-[260px] md:h-[400px] lg:h-[500px] md:w-[95%] lg:w-[80%]">
        <div
          className={`flex ${transition ? "transition-transform duration-1000" : ""}`}
          style={{ transform: `translateX(-${num * 100}%)` }}
        >
          {slides.map((image, index) => (
            <img
              key={index}
              src={image.src}
              alt={`Slide ${index}`}
              className="w-full shrink-0 h-[260px] md:h-[400px] lg:h-[500px] object-cover"
            />
          ))}
        </div>

        {/* ===== GRADIENT OVERLAY ===== */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>

        {/* ===== TEXT OVER IMAGE ===== */}
        <div className="absolute bottom-4 left-4 right-4 text-white md:bottom-6 md:left-6 md:right-6 lg:bottom-8 lg:left-8 lg:right-8">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold">YES India Foundation</h2>
          <p className="text-sm md:text-base lg:text-lg mt-1 opacity-90">
            Empowering communities through value-based education
          </p>
        </div>
      </div>

      {/* ===== FOUNDER SECTION ===== */}
      <div className="w-full bg-[#b79040] rounded-lg flex flex-col justify-center items-center pt-[32px] pb-[38px] mt-8 text-white md:w-[95%] lg:w-[80%] md:pt-10 md:pb-12 lg:pt-16 lg:pb-16">

        {/* ===== FOUNDER IMAGE ===== */}
        <div className="w-[232px] h-[243px] text-center flex flex-col justify-center items-center md:w-[300px] md:h-[320px] lg:w-[350px] lg:h-[380px]">
          <img
            src="founder_img_mobile.webp"
            alt="Founder"
            className="w-[159px] h-[182px] md:w-[200px] md:h-[220px] lg:w-[230px] lg:h-[250px]"
          />
          <h5 className="font-semibold mt-2 text-[20px] md:text-[24px] lg:text-[28px]">
            Shoukath Naeemi Al Bukhari
          </h5>
          <p className="md:text-lg lg:text-xl">Managing Director</p>
        </div>

        {/* ===== FOUNDER MESSAGE ===== */}
        <div className="flex flex-col justify-center gap-2 items-center mt-5 p-5 md:p-8 lg:p-10">
          <h2 className="text-[32px] md:text-4xl lg:text-5xl font-bold">Founder’s Message</h2>
          <p className="text-[15px] md:text-base lg:text-lg text-justify font-semibold">
            Mere education is not the solution for contemporary India, nor for
            the recent world. It solves problems, but only when it is alloyed
            with human values. Therefore, value-based education is the best
            development any country can fearlessly invest in.
            <br /><br />
            Still, villages of our proud India miss it. This is because India
            is beyond calculations.
            <br /><br />
            Inviting you too to join us.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
