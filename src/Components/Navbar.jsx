import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
function Navbar() {
  const [ison, setIson] = useState(false);
  function openNavigation() {
    setIson(!ison);
  }
  return (
    <div className="w-full h-screen">
      <div
        className={`w-[70%] h-screen bg-[#2a1b63] flex flex-col justify-start pt-30 underline-offset-6 underline items-start pl-10 text-justify text-lg font-semibold text-white fixed top-0 right-0 z-40 transition-transform duration-300 ${ison ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col gap-10">
          <Link to="/" onClick={()=>setIson(false)}>
            <p
              className={`cursor-pointer ${ison ? "opacity-100 transition-opacity duration-500" : "opacity-0 transition-none"}`}
            >
              Home
            </p>
          </Link>

          <Link to="/about" onClick={()=>setIson(false)}>
            <p
              className={`cursor-pointer ${ison ? "opacity-100 transition-opacity duration-500 delay-100" : "opacity-0 transition-none"}`}
            >
              About Us
            </p>
          </Link>

          <Link to="/admissions" onClick={()=>setIson(false)}>
            <p
              className={`cursor-pointer ${ison ? "opacity-100 transition-opacity duration-500 delay-300" : "opacity-0 transition-none"}`}
            >
              Admissions
            </p>
          </Link>

          <Link to="/studentlife" onClick={()=>setIson(false)}>
            <p
              className={`cursor-pointer ${ison ? "opacity-100 transition-opacity duration-500 delay-400" : "opacity-0 transition-none"}`}
            >
              Student Life
            </p>
          </Link>

          <Link to="/facilities" onClick={()=>setIson(false)}>
            <p
              className={`cursor-pointer ${ison ? "opacity-100 transition-opacity duration-500 delay-500" : "opacity-0 transition-none"}`}
            >
              Facilities
            </p>
          </Link>

          <Link to="/gallery" onClick={()=>setIson(false)}>
            <p
              className={`cursor-pointer ${ison ? "opacity-100 transition-opacity duration-500 delay-600" : "opacity-0 transition-none"}`}
            >
              Gallery
            </p>
          </Link>

          <Link to="/contact" onClick={()=>setIson(false)}>
            <p
              className={`cursor-pointer ${ison ? "opacity-100 transition-opacity duration-500 delay-700" : "opacity-0 transition-none"}`}
            >
              Contacts
            </p>
          </Link>
        </div>
      </div>
      <nav className="w-full h-20 bg-white flex items-center z-10 justify-between px-4">
        <div className=" flex items-center justify-center gap-3">
          <img
            src="school_logo1.png"
            className="h-14"
            alt="YES School logo"
          />
          <div className="leading-tight">
            <h1 className="text-lg font-semibold text-[#2a1b63]">
              Yaseen English School
            </h1>
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Seri Khawaja
            </p>
          </div>
        </div>
        <i
          className={`fi fi-bs-menu-burger text-2xl transition-transform duration-300 cursor-pointer z-50 text-[#2a1b63] ${ison ? "-rotate-90 text-white" : ""}`}
          onClick={openNavigation}
        ></i>
      </nav>
      <Outlet />
    </div>
  );
}

export default Navbar;
