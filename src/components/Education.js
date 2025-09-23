"use client";
import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "../../i18n/i18n";

export default function Education() {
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

  // Decide alignment
  const alignment = i18n.language === "ar" ? "text-right" : "text-left";

  // Timeline content from translations
  const timeline = t("education.timeline", { returnObjects: true });

  return (
    <section
      id="education"
      className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 px-6 md:px-16"
    >
      <div className={`max-w-6xl mx-auto ${alignment}`}>
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold mb-4 text-indigo-700"
        >
          {t("education.title")}
        </motion.h2>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded-full mb-12"></div>

        {/* === Responsive Timeline === */}
        <div>
          {/* Vertical Timeline (mobile) */}
          <div className="flex flex-col gap-12 md:hidden">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative flex items-start gap-4"
              >
                {/* Icon */}
                <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-indigo-300 text-indigo-500 shadow-md">
                  <FiBookOpen size={22} />
                </span>
                {/* Text */}
                <div className="bg-white rounded-xl shadow-md p-4 w-full">
                  <h3 className="text-lg font-bold text-indigo-700 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{item.desc}</p>
                  <span className="text-xs text-gray-400">{item.year}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Horizontal Timeline (desktop) */}
          <div className="hidden md:flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded"></div>

            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative z-10 w-40 sm:w-48 md:w-56 text-center"
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-indigo-300 text-indigo-500 shadow-md">
                    <FiBookOpen size={22} />
                  </span>
                </div>
                {/* Card */}
                <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
                  <h3 className="text-lg font-bold text-indigo-700 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{item.desc}</p>
                  <span className="text-xs text-gray-400">{item.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
