"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FiMenu, FiX, FiArrowUp, FiGlobe } from "react-icons/fi";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import "../../i18n/i18n";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [currentLang, setCurrentLang] = useState("ar");

  const navLinks = [
    { name: t("navbar.home"), href: "#home" },
    { name: t("navbar.about"), href: "#about" },
    { name: t("navbar.education"), href: "#education" },
    { name: t("navbar.experience"), href: "#experience" },
    { name: t("navbar.awards"), href: "#awards" },
    { name: t("navbar.projects"), href: "#initiatives" },
    { name: t("navbar.contact"), href: "#contact" },
  ];

  // Load saved language
  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "ar";
    i18n.changeLanguage(savedLang);
    document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
    setCurrentLang(savedLang);
  }, []);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowTopBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    restDelta: 0.001,
  });

  // Link animation
  const linkVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.5 },
    }),
  };

  // Change language
  const changeLanguage = () => {
    const newLang = currentLang === "ar" ? "en" : "ar";
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", newLang);
    setCurrentLang(newLang);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 shadow-md"
            : "bg-transparent"
        }`}
      >
        {/* Navbar content */}
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <motion.h1
            whileHover={{ rotate: -3, scale: 1.05 }}
            className="text-2xl font-extrabold text-gray-800 tracking-wide cursor-pointer"
          >
            {t("navbar.logo")}
          </motion.h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 text-gray-800 font-semibold relative">
            {navLinks.map((link, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={linkVariants}
                className="group relative"
              >
                <Link href={link.href}>{link.name}</Link>
                <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
              </motion.div>
            ))}

            {/* Download CV button */}
            <a
              href="/cv-nora.pdf"
              download
              className="px-4 py-2 bg-indigo-300 text-gray-900 rounded-lg font-semibold hover:bg-indigo-200 transition ml-4"
            >
              {t("navbar.cv")}
            </a>

            {/* Language Switcher Icon */}
            <button
              onClick={changeLanguage}
              className="ml-4 p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
              title={
                currentLang === "ar" ? "Switch to English" : "التبديل للعربية"
              }
            >
              <FiGlobe size={20} className="text-gray-800" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden text-gray-800 text-3xl">
            {open ? (
              <FiX onClick={() => setOpen(false)} />
            ) : (
              <FiMenu onClick={() => setOpen(true)} />
            )}
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.4 }}
              className="md:hidden bg-gradient-to-b from-purple-100 to-pink-100 text-gray-800 px-6 py-6 space-y-6"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={linkVariants}
                  className="text-lg font-medium"
                >
                  <Link href={link.href} onClick={() => setOpen(false)}>
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              {/* CV button mobile */}
              <a
                href="/cv-nora.pdf"
                download
                className="block text-center px-4 py-2 bg-indigo-300 text-gray-900 rounded-lg font-semibold hover:bg-indigo-200 transition"
              >
                {t("navbar.cv")}
              </a>

              {/* Language Switcher Icon Mobile */}
              <div className="flex justify-center">
                <button
                  onClick={changeLanguage}
                  className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
                  title={
                    currentLang === "ar"
                      ? "Switch to English"
                      : "التبديل للعربية"
                  }
                >
                  <FiGlobe size={22} className="text-gray-800" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="h-[4px] bg-indigo-300 origin-left"
        />
      </motion.nav>

      {/* Scroll To Top Button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.4 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 p-3 rounded-full bg-indigo-300 text-gray-900 shadow-md hover:bg-indigo-200 transition-colors z-50"
          >
            <FiArrowUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
