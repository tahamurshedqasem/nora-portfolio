"use client";
import { motion } from "framer-motion";
import { FiMic, FiBookOpen } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "../../i18n/i18n";

export default function Conferences() {
  const { t, i18n } = useTranslation();
  const [langLoaded, setLangLoaded] = useState(false);

  // Load lang from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "ar";
    i18n.changeLanguage(savedLang);
    document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
    setLangLoaded(true);
  }, [i18n]);

  if (!langLoaded) return null;

  // Alignment
  const alignment = i18n.language === "ar" ? "text-right" : "text-left";

  // Translated conferences list
  const conferences = t("conferences.list", { returnObjects: true });

  // Assign icons & placeholder images
  const icons = [
    <FiMic className="text-indigo-400" size={22} />,
    <FiBookOpen className="text-purple-400" size={22} />,
    <FiMic className="text-pink-400" size={22} />,
    <FiBookOpen className="text-green-400" size={22} />,
    <FiMic className="text-indigo-400" size={22} />,
  ];
  const images = [
    "/conf1.jpg",
    "/conf2.jpg",
    "/conf3.jpg",
    "/conf4.jpg",
    "/conf5.jpg",
  ];

  return (
    <section
      id="conferences"
      className="relative py-20 bg-gray-50 text-gray-900 px-6 md:px-16"
    >
      <div className={`max-w-6xl mx-auto ${alignment}`}>
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold mb-4 text-indigo-700 text-center md:text-start"
        >
          {t("conferences.title")}
        </motion.h2>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {conferences.map((conf, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden"
            >
              {/* Image */}
              <div className="h-40 w-full overflow-hidden">
                <img
                  src={images[i]}
                  alt={conf.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 text-indigo-600 font-semibold mb-2">
                  {icons[i]} <span>{conf.year}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {conf.title}
                </h3>
                <p className="text-sm text-gray-600">{conf.place}</p>
                <p className="text-xs text-gray-500 mt-2">{conf.type}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
