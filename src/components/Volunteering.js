"use client";
import { motion } from "framer-motion";
import { FiHeart, FiUsers, FiGlobe } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "../../i18n/i18n";

export default function Volunteering() {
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

  // Volunteering list from translations
  const volunteering = t("volunteering.list", { returnObjects: true });

  // Icons (pastel colors)
  const icons = [
    <FiUsers size={24} className="text-indigo-400" />,
    <FiGlobe size={24} className="text-purple-400" />,
    <FiHeart size={24} className="text-pink-400" />,
    <FiUsers size={24} className="text-green-400" />,
    <FiHeart size={24} className="text-red-400" />,
  ];

  return (
    <section
      id="volunteering"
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
          {t("volunteering.title")}
        </motion.h2>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-8">
          {volunteering.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition flex items-start gap-4"
            >
              <div>{icons[i]}</div>
              <p className="text-gray-700 leading-relaxed">{item.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
