"use client";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiZap,
  FiGlobe,
  FiAward,
  FiBookOpen,
  FiCompass,
  FiUsers,
  FiMusic,
} from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "../../i18n/i18n";

export default function Initiatives() {
  const { t, i18n } = useTranslation();
  const [langLoaded, setLangLoaded] = useState(false);

  // Load language from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "ar";
    i18n.changeLanguage(savedLang);
    document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
    setLangLoaded(true);
  }, [i18n]);

  if (!langLoaded) return null;

  // Alignment
  const alignment = i18n.language === "ar" ? "text-right" : "text-left";

  // Initiatives list from translations
  const initiatives = t("initiatives.list", { returnObjects: true });

  const icons = [
    <FiAward size={28} className="text-yellow-400" />,
    <FiZap size={28} className="text-purple-400" />,
    <FiGlobe size={28} className="text-pink-400" />,
    <FiCompass size={28} className="text-indigo-400" />,
    <FiUsers size={28} className="text-green-400" />,
    <FiGlobe size={28} className="text-blue-400" />,
    <FiTrendingUp size={28} className="text-orange-400" />,
    <FiBookOpen size={28} className="text-red-400" />,
    <FiMusic size={28} className="text-teal-400" />,
  ];

  return (
    <section
      id="initiatives"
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
          {t("initiatives.title")}
        </motion.h2>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {initiatives.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg hover:-translate-y-2 transition"
            >
              <div className="mb-4">{icons[i]}</div>
              <h3 className="text-lg font-bold text-indigo-700 leading-relaxed">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
