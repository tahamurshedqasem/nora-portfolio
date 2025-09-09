"use client";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiZap,
  FiGlobe,
  FiAward,
  FiBookOpen,
  FiCompass,
  FiUsers,
  FiHeart,
  FiMusic,
} from "react-icons/fi";

export default function Initiatives() {
  const initiatives = [
    {
      title:
        "مبادرة قمة ( لتنمية الشخصية الوطنية في سياق تعزيز الهوية والقيم الإنسانية المشتركة )",
      icon: <FiAward size={28} className="text-yellow-500" />,
    },
    {
      title: "مبادرة المدارس المتعلمة مدخل لتنمية مهارات التدريب والابتكار",
      icon: <FiZap size={28} className="text-purple-600" />,
    },
    {
      title: "مبادرة هنا طلاب العالم (التسامح يوحدنا)",
      icon: <FiGlobe size={28} className="text-pink-600" />,
    },
    {
      title: "مبادرة الحد الجنوبي (عذرا يا أزمات تعليمي مستمر)",
      icon: <FiCompass size={28} className="text-indigo-600" />,
    },
    {
      title: "مبادرة عربة المصادر المتنقلة",
      icon: <FiUsers size={28} className="text-green-600" />,
    },
    {
      title: "مبادرة تبادل الخبرات والمهارات التعليمية الدولية",
      icon: <FiGlobe size={28} className="text-blue-500" />,
    },
    {
      title: "مشروع التنمية المهنية (أرتقي بمهنتي)",
      icon: <FiTrendingUp size={28} className="text-orange-500" />,
    },
    {
      title: "مشروع المسائل الأربع (ديني يقيني)",
      icon: <FiBookOpen size={28} className="text-red-500" />,
    },
    {
      title: "مشروع تحسين الترتيل بالوعي الصوتي",
      icon: <FiMusic size={28} className="text-teal-600" />,
    },
  ];

  return (
    <section
      id="initiatives"
      className="relative py-20 bg-gray-50 text-gray-900 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto text-center md:text-right">
        {/* العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold mb-4 text-indigo-700"
        >
          المبادرات والمشاريع التطويرية
        </motion.h2>

        {/* خط تحت العنوان */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* الشبكة */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {initiatives.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold text-indigo-700 leading-relaxed">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
