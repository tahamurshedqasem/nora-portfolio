"use client";
import { motion } from "framer-motion";
import { FiMic, FiBookOpen } from "react-icons/fi";

export default function Conferences() {
  const conferences = [
    {
      year: "2024",
      title: "ورقة عمل عن ابتكار (S.C.E)",
      place: "المعرض السعودي للاختراع والابتكارات – جدة",
      type: "مشاركة بورقة عمل",
      icon: <FiMic className="text-indigo-600" size={22} />,
    },
    {
      year: "2023",
      title: "ملتقى التعليم المستمر",
      place: "إدارة تعليم جدة",
      type: "ورشة تدريبية",
      icon: <FiBookOpen className="text-purple-600" size={22} />,
    },
    {
      year: "2023",
      title: "المؤتمر الدولي الثاني المعلم والتعليم الجيد",
      place: "جامعة الملك خالد – عسير",
      type: "بحث علمي",
      icon: <FiMic className="text-pink-600" size={22} />,
    },
    {
      year: "2022",
      title: "ملتقى التعليم المدمج (السبورة الفنلندية)",
      place: "تعليم عسير",
      type: "ورشة عمل",
      icon: <FiBookOpen className="text-green-600" size={22} />,
    },
    {
      year: "2021",
      title: "الملتقى التربوي الخليجي (التعليم الافتراضي مقدمة لتعليم جديد)",
      place: "الكويت",
      type: "ورقة عمل",
      icon: <FiMic className="text-indigo-600" size={22} />,
    },
  ];

  return (
    <section
      id="conferences"
      className="relative py-20 bg-white text-gray-900 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold mb-4 text-indigo-700 text-center md:text-right"
        >
          المؤتمرات والدورات
        </motion.h2>

        {/* خط تحت العنوان */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* القائمة */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm md:text-base">
                <th className="p-3 text-right">السنة</th>
                <th className="p-3 text-right">العنوان</th>
                <th className="p-3 text-right">المكان</th>
                <th className="p-3 text-right">النوع</th>
              </tr>
            </thead>
            <tbody>
              {conferences.map((conf, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3 font-semibold text-indigo-600 flex items-center gap-2">
                    {conf.icon} {conf.year}
                  </td>
                  <td className="p-3">{conf.title}</td>
                  <td className="p-3 text-gray-600">{conf.place}</td>
                  <td className="p-3 text-sm text-gray-500">{conf.type}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
