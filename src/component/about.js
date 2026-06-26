import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function About() {
  const navigate = useNavigate();

  // مصفوفة بيانات الفريق مع روابط صور مستقرة من Unsplash
  const teamMembers = [
    {
      role: "Frontend Developer",
      name: "Alex Johnson",
      image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=300&q=80"
    },
    {
      role: "Backend Developer",
      name: "Michael Smith",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
    },
    {
      role: "UI/UX Designer",
      name: "Sarah Lee",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-5 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-teal-600">DevCompany</h1>

        <div className="flex gap-6 font-medium text-gray-600">
          <button onClick={() => navigate("/")} className="hover:text-teal-600 transition">Home</button>
          <button className="text-teal-600 font-semibold">About</button>
          <button onClick={() => navigate("/services")} className="hover:text-teal-600 transition">Services</button>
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
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-4"
        >
          About <span className="text-teal-600">Us</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-gray-600 max-w-2xl mx-auto"
        >
          We are a passionate team focused on building modern, scalable and
          beautiful web applications.
        </motion.p>
      </div>

      {/* STORY */}
      <div className="px-10 py-20 flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 space-y-4"
        >
          <h2 className="text-3xl font-bold">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            Our journey started with a simple idea: create high-quality digital
            experiences that truly make a difference.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Over the years, we have worked with multiple clients delivering
            scalable and efficient solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1"
        >
          {/* صورة ثابتة ومستقرة لقصة الشركة */}
          <div className="rounded-2xl overflow-hidden shadow-lg h-72">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
              alt="Team working together" 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* TEAM */}
      <div className="px-10 py-20 bg-white text-center">
        <h2 className="text-3xl font-bold mb-10">Our Team</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="p-6 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition bg-gray-50 border border-gray-100"
            >
              {/* صورة عضو الفريق */}
              <div className="h-40 w-40 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white shadow-sm">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-800">{member.name}</h3>
              <p className="text-teal-600 font-medium text-sm mb-2">{member.role}</p>
              <p className="text-gray-500 text-sm">Professional Team Member</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-teal-600 text-white text-center py-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-4"
        >
          Want to work with us?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-teal-100 mb-6"
        >
          Let’s build something amazing together.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate("/contact")}
          className="bg-white text-teal-600 px-6 py-3 rounded-full font-bold shadow-md hover:bg-gray-100 transition"
        >
          Contact Us
        </motion.button>
      </div>

    </div>
  );
}