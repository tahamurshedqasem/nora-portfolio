"use client";
import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiBriefcase } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "../../i18n/i18n";

export default function About() {
  const { t, i18n } = useTranslation();
  const [langLoaded, setLangLoaded] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "ar";
    i18n.changeLanguage(savedLang);
    document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
    setLangLoaded(true);
  }, [i18n]);

  if (!langLoaded) return null;

  const highlights = [
    {
      icon: <FiBookOpen size={32} className="text-indigo-500" />,
      title: t("about.qualifications.title"),
      desc: t("about.qualifications.desc"),
    },
    {
      icon: <FiBriefcase size={32} className="text-purple-500" />,
      title: t("about.experience.title"),
      desc: t("about.experience.desc"),
    },
    {
      icon: <FiAward size={32} className="text-pink-500" />,
      title: t("about.awards.title"),
      desc: t("about.awards.desc"),
    },
  ];

  // decide alignment based on lang
  const alignment = i18n.language === "ar" ? "text-right" : "text-left";

  return (
    <section
      id="about"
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
          {t("about.title")}
        </motion.h2>

        {/* Divider */}
        <div className="w-20 h-1 bg-indigo-200 rounded-full mb-10"></div>

        {/* Intro Paragraph */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl leading-relaxed max-w-4xl mb-12 text-gray-700"
        >
          {t("about.intro")}
        </motion.p>

        {/* Highlight Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-lg transition group"
            >
              <div className="mb-4 flex justify-center md:justify-start">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-indigo-600 transition">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
