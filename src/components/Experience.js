"use client";
import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "../../i18n/i18n";

export default function Experience() {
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

  // Dynamic alignment
  const alignment = i18n.language === "ar" ? "text-right" : "text-left";

  // Experiences from translations
  const experiences = t("experience.list", { returnObjects: true });

  return (
    <section
      id="experience"
      className="relative py-20 bg-gray-50 text-gray-900 px-6 md:px-16"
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
          {t("experience.title")}
        </motion.h2>

        {/* Divider */}
        <div className="w-20 h-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded-full mb-12"></div>

        {/* Experience Cards */}
        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <span className="flex items-center justify-center w-12 h-12 bg-indigo-200 text-indigo-700 rounded-full shadow-sm">
                    <FiBriefcase size={22} />
                  </span>
                </div>

                {/* Experience Details */}
                <div>
                  <h3 className="text-xl font-bold text-indigo-700">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    {exp.place} | <span>{exp.period}</span>
                  </p>
                  <p className="text-gray-700 leading-relaxed">{exp.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
