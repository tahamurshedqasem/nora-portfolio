"use client";
import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";

export default function Education() {
  const timeline = [
    {
      year: "جاري",
      title: "دكتوراه في السياسات التربوية",
      desc: "باحثة دكتوراه تركّز على تطوير السياسات التعليمية وتعزيز الابتكار.",
    },
    {
      year: "—",
      title: "ماجستير الآداب في وسائل وتكنولوجيا التعليم",
      desc: "توظيف التكنولوجيا في التعليم لتحسين مخرجات التعلم.",
    },
    {
      year: "—",
      title: "بكالوريوس شريعة وأصول دين",
      desc: "جامعة الإمام محمد بن سعود الإسلامية.",
    },
    {
      year: "—",
      title: "دبلوم عالي في التربية",
      desc: "الجامعة العربية المفتوحة.",
    },
    {
      year: "—",
      title: "دبلوم ICDL – الرخصة الدولية لقيادة الحاسب",
      desc: "إتقان تطبيقات الحاسب الأساسية.",
    },
  ];

  return (
    <section
      id="education"
      className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 px-6 md:px-16"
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
          المؤهلات العلمية
        </motion.h2>

        {/* خط تحت العنوان */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-12 mx-auto"></div>

        {/* === Responsive Timeline === */}
        <div>
          {/* الخط الزمني العمودي (للموبايل) */}
          <div className="flex flex-col gap-12 md:hidden">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative flex items-start gap-4 text-right"
              >
                {/* الأيقونة */}
                <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-indigo-600 text-indigo-600 shadow-lg">
                  <FiBookOpen size={22} />
                </span>
                {/* النص */}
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

          {/* الخط الزمني الأفقي (للشاشات الأكبر من md) */}
          <div className="hidden md:flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded"></div>

            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative z-10 w-40 sm:w-48 md:w-56 text-center"
              >
                {/* الأيقونة */}
                <div className="flex justify-center mb-4">
                  <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-indigo-600 text-indigo-600 shadow-lg">
                    <FiBookOpen size={22} />
                  </span>
                </div>
                {/* البطاقة */}
                <div className="bg-white rounded-xl shadow-lg p-4 hover:shadow-2xl transition">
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
