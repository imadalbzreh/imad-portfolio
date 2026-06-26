import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-5 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-teal-600">DevCompany</h1>

        <div className="flex gap-6 font-medium text-gray-600">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/about")}>About</button>
          <button onClick={() => navigate("/services")}>Services</button>
          <button className="text-teal-600 font-semibold">Contact</button>
        </div>

        <button
          onClick={() => navigate("/")}
          className="bg-teal-600 text-white px-4 py-2 rounded-full hover:bg-teal-700 transition"
        >
          Back Home
        </button>
      </div>

      {/* HERO */}
      <div className="text-center py-20 bg-gradient-to-r from-teal-100 via-white to-gray-100">
        <h1 className="text-5xl font-bold mb-4">
          Contact <span className="text-teal-600">Us</span>
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          We’d love to hear from you. Send us a message and we will respond as soon as possible.
        </p>
      </div>

      {/* CONTACT SECTION */}
      <div className="px-10 py-16 flex flex-col md:flex-row gap-10">

        {/* LEFT INFO */}
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold">Get In Touch</h2>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-bold text-teal-600">📍 Address</h3>
            <p className="text-gray-600">Damascus, Syria</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-bold text-teal-600">📧 Email</h3>
            <p className="text-gray-600">contact@devcompany.com</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-bold text-teal-600">📞 Phone</h3>
            <p className="text-gray-600">+963 999 999 999</p>
          </div>
        </div>

        {/* FORM */}
        <div className="flex-1 bg-white p-8 rounded-2xl shadow">

          <h2 className="text-2xl font-bold mb-6">Send Message</h2>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            ></textarea>

            <button
              type="button"
              className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

      {/* CTA */}
      <div className="bg-teal-600 text-white text-center py-16">
        <h2 className="text-3xl font-bold mb-3">
          Let’s build something together
        </h2>

        <button
          onClick={() => navigate("/services")}
          className="bg-white text-teal-600 px-6 py-3 rounded-full font-bold hover:scale-105 transition"
        >
          View Services
        </button>
      </div>

    </div>
  );
}