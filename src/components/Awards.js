"use client";
import { motion } from "framer-motion";
import Slider from "react-slick";
import { FiAward } from "react-icons/fi";

export default function Awards() {
  const awards = [
    {
      title: "أفضل 50 معلم ملهم حول العالم",
      year: "2023",
      place: "جائزة فاركي العالمية – تكريم اليونسكو، باريس",
    },
    {
      title: "الميدالية الذهبية عن مشروع Cursor",
      year: "2024",
      place: "المعرض الدولي للاختراعات SGIE – جدة",
    },
    {
      title: "ميداليتان (محلية – أوروبية) عن البطاقة التعليمية الذكية",
      year: "2023",
      place: "المعرض الدولي للاختراعات SGIE",
    },
    {
      title: "جائزة ملهمون على مستوى العرب",
      year: "2023",
      place: "الإمارات العربية المتحدة",
    },
    {
      title: "جائزة حمدان بن راشد آل مكتوم للأداء التعليمي المتميز",
      year: "1439هـ",
      place: "الإمارات",
    },
  ];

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
      <div className="max-w-6xl mx-auto text-center">
        {/* العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold mb-4 text-indigo-700"
        >
          الجوائز والأوسمة
        </motion.h2>

        {/* خط تحت العنوان */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-12 mx-auto"></div>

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
              <div className="bg-gray-50 rounded-xl shadow-lg p-6 h-full flex flex-col justify-between hover:shadow-2xl transition">
                <div className="flex justify-center mb-4">
                  <span className="flex items-center justify-center w-14 h-14 bg-yellow-400 text-white rounded-full shadow-md">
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
