import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Services() {
  const navigate = useNavigate();

  // تحديث المصفوفة لتشمل كود SVG كأيقونة لكل خدمة
  const services = [
    {
      title: "Web Development",
      desc: "We build fast, scalable and modern web applications.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: "UI/UX Design",
      desc: "Clean and user-friendly interfaces for better experience.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      )
    },
    {
      title: "Backend Development",
      desc: "Secure APIs, databases and server-side logic.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      )
    },
    {
      title: "Mobile Apps",
      desc: "Cross-platform mobile applications for Android & iOS.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-5 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-teal-600">DevCompany</h1>

        <div className="flex gap-6 font-medium text-gray-600">
          <button onClick={() => navigate("/")} className="hover:text-teal-600 transition">Home</button>
          <button onClick={() => navigate("/about")} className="hover:text-teal-600 transition">About</button>
          <button className="text-teal-600 font-semibold">Services</button>
          <button onClick={() => navigate("/contact")} className="hover:text-teal-600 transition">Contact</button>
        </div>

        <button
          onClick={() => navigate("/contact")}
          className="bg-teal-600 text-white px-4 py-2 rounded-full hover:bg-teal-700 transition"
        >
          Get Started
        </button>
      </div>

      {/* HERO */}
      <div className="text-center py-24 px-6 bg-gradient-to-r from-teal-100 via-white to-gray-100">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-4"
        >
          Our <span className="text-teal-600">Services</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-gray-600 max-w-2xl mx-auto"
        >
          We provide high-quality digital services to help your business grow.
        </motion.p>

      </div>

      {/* SERVICES GRID */}
      <div className="px-10 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {services.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="bg-white p-6 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition"
          >
            {/* الدائرة الحاضنة للأيقونة مع تمركز الأيقونة بداخلها */}
            <div className="h-12 w-12 bg-teal-100 rounded-full mb-4 flex items-center justify-center">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-teal-600 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-500 text-sm">
              {item.desc}
            </p>
          </motion.div>
        ))}

      </div>

      {/* CTA */}
      <div className="bg-teal-600 text-white text-center py-20">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-4"
        >
          Ready to start your project?
        </motion.h2>

        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate("/contact")}
          className="bg-white text-teal-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition"
        >
          Contact Us
        </motion.button>

      </div>

    </div>
  );
}