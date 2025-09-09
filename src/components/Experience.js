"use client";
import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

export default function Experience() {
  const experiences = [
    {
      role: "معلمة / أخصائية مراكز مصادر تعلم",
      place: "وزارة التعليم",
      period: "—",
      desc: "إدارة وتطوير مراكز مصادر التعلم وتوظيف التكنولوجيا في العملية التعليمية.",
    },
    {
      role: "عضو المجلس الاستشاري للمعلمين",
      place: "وزارة التعليم",
      period: "—",
      desc: "المشاركة في صياغة المبادرات والسياسات التعليمية الوطنية.",
    },
    {
      role: "مدربة دولية معتمدة",
      place: "مراكز تدريب محلية ودولية",
      period: "—",
      desc: "تنفيذ أكثر من 150 دورة تدريبية في مجالات التعليم والموارد البشرية.",
    },
    {
      role: "محكمة جوائز تعليمية",
      place: "جوائز محلية ودولية",
      period: "2019 - 2024",
      desc: "تحكيم ملفات التميز التعليمي والمشاريع التطويرية على المستويين المحلي والعالمي.",
    },
    {
      role: "مديرة مركز الخامسة لتعليم الكبيرات",
      place: "إدارة التعليم",
      period: "—",
      desc: "إدارة المركز وتنظيم برامج تعليم الكبار والإشراف على الأنشطة.",
    },
  ];

  return (
    <section
      id="experience"
      className="relative py-20 bg-gray-50 text-gray-900 px-6 md:px-16"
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
          الخبرات العملية
        </motion.h2>

        {/* خط تحت العنوان */}
        <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* قائمة الخبرات */}
        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition"
            >
              <div className="flex items-start gap-4">
                {/* أيقونة */}
                <div className="flex-shrink-0">
                  <span className="flex items-center justify-center w-12 h-12 bg-indigo-600 text-white rounded-full shadow-md">
                    <FiBriefcase size={22} />
                  </span>
                </div>

                {/* تفاصيل الخبرة */}
                <div>
                  <h3 className="text-xl font-bold text-indigo-700">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    {exp.place} | <span>{exp.period}</span>
                  </p>
                  <p className="text-gray-700 leading-relaxed">{exp.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
