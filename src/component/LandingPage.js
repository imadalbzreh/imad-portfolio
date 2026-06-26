import { useNavigate } from "react-router-dom";
import codeImage from "../assets/code.jpg";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-5 bg-white shadow-md sticky top-0 z-50">

        <h1 className="text-2xl font-bold text-teal-600">
          DevCompany
        </h1>

        <div className="flex gap-6 font-medium text-gray-600">
          <button className="hover:text-teal-600">Home</button>

          <button onClick={() => navigate("/about")} className="hover:text-teal-600">
            About
          </button>

          <button onClick={() => navigate("/services")} className="hover:text-teal-600">
            Services
          </button>

          <button onClick={() => navigate("/contact")} className="hover:text-teal-600">
            Contact
          </button>
        </div>

        <button
          onClick={() => navigate("/contact")}
          className="bg-teal-600 text-white px-4 py-2 rounded-full hover:bg-teal-700"
        >
          Get Started
        </button>
      </div>

      {/* HERO */}
      <div className="flex flex-col md:flex-row items-center justify-between px-10 py-28 bg-gradient-to-r from-teal-50 to-gray-100">

        {/* TEXT */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-bold leading-tight">
            We Build Modern <span className="text-teal-600">Web Apps</span>
          </h1>

          <p className="mt-5 text-gray-600 max-w-xl">
            We are a professional development company that creates
            fast, scalable and beautiful digital experiences for businesses.
          </p>

          <div className="flex gap-4 mt-8 justify-center md:justify-start">
            <button
              onClick={() => navigate("/contact")}
              className="bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700"
            >
              Start Project
            </button>

            <button className="border border-gray-400 px-6 py-3 rounded-full hover:border-teal-600 hover:text-teal-600">
              Learn More
            </button>
          </div>
        </div>

        {/* IMAGE */}
        <div className="flex-1 mt-10 md:mt-0">
          <img
            src={codeImage}
            alt="code"
            className="w-full max-w-md mx-auto rounded-2xl shadow-2xl hover:scale-105 transition duration-300"
          />
        </div>

      </div>

      {/* FEATURES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 py-16">

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-teal-600">⚡ Fast Performance</h3>
          <p className="text-gray-500 mt-2">
            Optimized applications with high speed and performance.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-teal-600">🎨 Modern UI</h3>
          <p className="text-gray-500 mt-2">
            Clean, responsive and user-friendly design systems.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-teal-600">🚀 Scalable</h3>
          <p className="text-gray-500 mt-2">
            Built to grow with your business needs.
          </p>
        </div>

      </div>

      {/* ABOUT PREVIEW */}
      <div className="bg-white px-10 py-20 flex flex-col md:flex-row items-center gap-10">

        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-800">
            About Our Company
          </h2>

          <p className="text-gray-500 mt-4">
            We are a team of developers and designers passionate about
            building high-quality web and mobile applications.
          </p>

          <button className="mt-6 bg-teal-600 text-white px-5 py-2 rounded-full">
            Read More
          </button>
        </div>

        <div className="flex-1">
          <img
            src={codeImage}
            alt="about"
            className="rounded-2xl shadow-lg"
          />
        </div>

      </div>

      {/* CTA */}
      <div className="bg-teal-600 text-white text-center py-16">

        <h2 className="text-3xl font-bold">
          Ready to build your project?
        </h2>

        <p className="mt-2 text-teal-100">
          Let’s work together and create something amazing.
        </p>

        <button
          onClick={() => navigate("/contact")}
          className="mt-6 bg-white text-teal-600 px-6 py-3 rounded-full font-bold"
        >
          Contact Us
        </button>

      </div>

      {/* FOOTER */}
      <div className="bg-gray-900 text-white text-center py-6">
        <p>© 2026 DevCompany. All rights reserved.</p>
      </div>

    </div>
  );
}