"use client";
import { motion } from "framer-motion";
import { FiBookOpen, FiFileText } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "../../i18n/i18n";

export default function Research() {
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

  // Content from translations
  const books = t("research.books", { returnObjects: true });
  const research = t("research.research", { returnObjects: true });

  return (
    <section
      id="research"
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
          {t("research.title")}
        </motion.h2>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded-full mb-12"></div>

        {/* Books */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-purple-600 mb-6 flex items-center gap-2">
            <FiBookOpen /> {t("research.booksTitle")}
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {books.map((book, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition"
              >
                <h4 className="font-semibold text-indigo-700 mb-2">
                  {book.title}
                </h4>
                <span className="text-sm text-gray-500">{book.year}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Research */}
        <div>
          <h3 className="text-2xl font-bold text-pink-600 mb-6 flex items-center gap-2">
            <FiFileText /> {t("research.researchTitle")}
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-6">
            {research.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition"
              >
                <h4 className="font-semibold text-indigo-700 mb-2">
                  {item.title}
                </h4>
                <span className="text-sm text-gray-500">{item.year}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
