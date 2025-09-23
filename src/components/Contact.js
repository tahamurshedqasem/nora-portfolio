"use client";
import { motion } from "framer-motion";
import { FiMail, FiLinkedin, FiGlobe } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "../../i18n/i18n";

export default function Contact() {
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

  // Contact list (translations)
  const contacts = [
    {
      name: t("contact.email"),
      link: "mailto:noraxl@hotmail.com",
      icon: <FiMail size={28} className="text-red-400" />,
    },
    {
      name: t("contact.linkedin"),
      link: "https://linkedin.com/in/nora-al-suroor-86798361",
      icon: <FiLinkedin size={28} className="text-blue-400" />,
    },
    {
      name: t("contact.blog"),
      link: "http://noraxl.blogspot.com",
      icon: <FiGlobe size={28} className="text-green-400" />,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-6 md:px-16"
    >
      <div className={`max-w-5xl mx-auto ${alignment}`}>
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold mb-4 text-center md:text-start"
        >
          {t("contact.title")}
        </motion.h2>

        {/* Divider */}
        <div className="w-24 h-1 bg-yellow-300 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* Contact links */}
        <div className="flex flex-col md:flex-row justify-center md:justify-start gap-8">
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
              className="flex items-center gap-3 bg-white/10 hover:bg-white/20 px-6 py-4 rounded-xl shadow-md transition"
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
