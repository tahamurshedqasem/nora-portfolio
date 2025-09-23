"use client";
import { motion } from "framer-motion";
import Slider from "react-slick";
import { FiAward } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "../../i18n/i18n";

export default function Awards() {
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

  // Awards list from translations
  const awards = t("awards.list", { returnObjects: true });

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section
      id="awards"
      className="relative py-20 bg-white text-gray-900 px-6 md:px-16"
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
          {t("awards.title")}
        </motion.h2>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* Carousel */}
        <Slider {...settings}>
          {awards.map((award, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="px-4"
            >
              <div className="bg-gray-50 rounded-xl shadow-md p-6 h-full flex flex-col justify-between hover:shadow-lg transition">
                <div className="flex justify-center mb-4">
                  <span className="flex items-center justify-center w-14 h-14 bg-yellow-200 text-yellow-700 rounded-full shadow-sm">
                    <FiAward size={28} />
                  </span>
                </div>
                <h3 className="text-lg font-bold text-indigo-700 mb-2">
                  {award.title}
                </h3>
                <p className="text-sm text-gray-500">{award.place}</p>
                <span className="text-xs text-gray-400 mt-3">{award.year}</span>
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
