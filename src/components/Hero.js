"use client";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FiArrowDownCircle } from "react-icons/fi";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "../../i18n/i18n";

export default function Hero() {
  const { t, i18n } = useTranslation();
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  // Load language from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "ar";
    i18n.changeLanguage(savedLang);
    document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
  }, [i18n]);

  const handleMouseMove = (e) => {
    const { offsetWidth, offsetHeight } = e.currentTarget;
    const { offsetX, offsetY } = e.nativeEvent;
    const rotateX = (offsetY / offsetHeight - 0.5) * -20;
    const rotateY = (offsetX / offsetWidth - 0.5) * 20;
    setRotate({ x: rotateX, y: rotateY });
  };

  const resetRotate = () => setRotate({ x: 0, y: 0 });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-gray-900 overflow-hidden px-6 md:px-16 pt-24 md:pt-32"
    >
      {/* Soft glowing circles */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-20 left-20 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl"
      />
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-32 right-24 w-96 h-96 bg-pink-200/40 rounded-full blur-3xl"
      />

      {/* Texts */}
      <div className="flex-1 z-10 text-center md:text-right">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight text-gray-800"
        >
          {t("hero.greeting")}{" "}
          <span className="text-indigo-500">{t("hero.name")}</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg sm:text-xl md:text-2xl font-medium mb-6 text-gray-700"
        >
          <Typewriter
            words={t("hero.roles", { returnObjects: true })}
            loop
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </motion.h2>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center md:justify-end"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-200 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-indigo-100 transition"
          >
            {t("hero.projects")}
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-indigo-300 font-semibold rounded-lg text-gray-800 hover:bg-white hover:text-indigo-600 transition"
          >
            {t("hero.contact")}
          </a>
        </motion.div>

        {/* CV Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-6"
        >
          <a
            href="/cv-nora.pdf"
            download
            className="px-8 py-3 font-semibold rounded-lg bg-purple-200 text-gray-900 hover:bg-purple-100 transition shadow-md"
          >
            {t("hero.cv")}
          </a>
        </motion.div>
      </div>

      {/* Profile Image with 3D tilt */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={resetRotate}
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
          scale: 1,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 10 }}
        className="flex-1 flex justify-center md:justify-end mt-10 md:mt-0 z-10"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full p-[5px] bg-gradient-to-r from-indigo-200 to-pink-200 shadow-md"
        >
          <div className="relative w-full h-full rounded-full overflow-hidden">
            <Image
              src="/profile.png"
              alt={t("hero.name")}
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Down Icon */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 md:bottom-10 cursor-pointer"
      >
        <FiArrowDownCircle size={40} className="text-indigo-400" />
      </motion.div>
    </section>
  );
}
