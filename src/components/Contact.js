"use client";
import { motion } from "framer-motion";
import { FiMail, FiLinkedin, FiGlobe } from "react-icons/fi";

export default function Contact() {
  const contacts = [
    {
      name: "البريد الإلكتروني",
      link: "mailto:noraxl@hotmail.com",
      icon: <FiMail size={28} className="text-red-500" />,
    },
    {
      name: "حساب لينكدإن",
      link: "https://linkedin.com/in/nora-al-suroor-86798361",
      icon: <FiLinkedin size={28} className="text-blue-600" />,
    },
    {
      name: "المدونة",
      link: "http://noraxl.blogspot.com",
      icon: <FiGlobe size={28} className="text-green-600" />,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-6 md:px-16"
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold mb-4"
        >
          تواصل معي
        </motion.h2>

        {/* خط تحت العنوان */}
        <div className="w-24 h-1 bg-yellow-400 rounded-full mb-12 mx-auto"></div>

        {/* الروابط */}
        <div className="flex flex-col md:flex-row justify-center gap-8">
          {contacts.map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 bg-white/10 hover:bg-white/20 px-6 py-4 rounded-xl shadow-lg transition"
            >
              {item.icon}
              <span className="text-lg font-medium">{item.name}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
