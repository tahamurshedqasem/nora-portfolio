"use client";
import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiBriefcase } from "react-icons/fi";

export default function About() {
  const highlights = [
    {
      icon: <FiBookOpen size={32} className="text-indigo-600" />,
      title: "المؤهلات العلمية",
      desc: "بكالوريوس شريعة وأصول دين، ماجستير وسائل وتكنولوجيا التعليم، باحثة دكتوراه في السياسات التربوية.",
    },
    {
      icon: <FiBriefcase size={32} className="text-purple-600" />,
      title: "الخبرات العملية",
      desc: "معلمة وأخصائية مراكز مصادر تعلم، مدربة دولية، محكمة جوائز تعليمية محلية ودولية.",
    },
    {
      icon: <FiAward size={32} className="text-pink-600" />,
      title: "الجوائز والإنجازات",
      desc: "ضمن أفضل 50 معلم ملهم حول العالم 2023، جوائز ابتكار دولية، وجائزة حمدان للأداء التعليمي المتميز.",
    },
  ];

  return (
    <section
      id="about"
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
          نبذة مختصرة
        </motion.h2>

        {/* خط تحت العنوان */}
        <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-10 mx-auto md:mx-0"></div>

        {/* الفقرة التعريفية */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl leading-relaxed max-w-4xl mx-auto md:mx-0 mb-12"
        >
          أنا{" "}
          <span className="font-semibold text-indigo-700">نورة آل سرور</span>،
          معلمة وأخصائية مراكز مصادر تعلم، وباحثة دكتوراه في السياسات التربوية.
          أعمل على تطوير التعليم من خلال الابتكار وتوظيف التكنولوجيا والذكاء
          الاصطناعي. حصلت على العديد من الجوائز المحلية والدولية، وأسعى لغرس
          القيم الإنسانية وتعزيز مهارات التفكير والإبداع لدى الأجيال القادمة.
        </motion.p>

        {/* البطاقات */}
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition group"
            >
              <div className="mb-4 flex justify-center md:justify-start">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-indigo-600 transition">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
