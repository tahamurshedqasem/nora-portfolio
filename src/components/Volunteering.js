"use client";
import { motion } from "framer-motion";
import { FiHeart, FiUsers, FiGlobe } from "react-icons/fi";

export default function Volunteering() {
  const volunteering = [
    {
      title:
        "تقديم برامج تدريبية ميدانية للطلاب والمعلمين وفق معايير الجمعية الدولية لتكنولوجيا التعليم ISTE",
      icon: <FiUsers size={24} className="text-indigo-600" />,
    },
    {
      title:
        "أعمال تطوعية ضمن منظمة اليونسكو: المشاركة في حملات تمكين المرأة وبرامج التنمية المستدامة",
      icon: <FiGlobe size={24} className="text-purple-600" />,
    },
    {
      title:
        "أعمال تطوعية مع منظمة اليونيسيف: برامج خيرية للأطفال ضمن UNICEF Kid Power",
      icon: <FiHeart size={24} className="text-pink-600" />,
    },
    {
      title:
        "تقديم ورش عمل ودورات توعوية ضمن مؤسسات المجتمع المحلية والإقليمية (مثل مركز ديبونو، جمعية شمعة أمل، جمعية رعاية مرضى السرطان)",
      icon: <FiUsers size={24} className="text-green-600" />,
    },
    {
      title:
        "تنفيذ ما يقارب 5000 ساعة تطوعية مسجلة على منصة العمل التطوعي الوطنية",
      icon: <FiHeart size={24} className="text-red-500" />,
    },
  ];

  return (
    <section
      id="volunteering"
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
          الأعمال التطوعية
        </motion.h2>

        {/* خط تحت العنوان */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* البطاقات */}
        <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-8">
          {volunteering.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-2xl transition flex items-start gap-4"
            >
              <div>{item.icon}</div>
              <p className="text-gray-700 leading-relaxed text-right">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
