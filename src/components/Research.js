"use client";
import { motion } from "framer-motion";
import { FiBookOpen, FiFileText } from "react-icons/fi";

export default function Research() {
  const books = [
    { title: "نظام إدارة الجودة الشاملة في التعليم", year: "—" },
    { title: "كتاب النفس بين الشعر والعقيدة", year: "—" },
    { title: "كتاب التكنولوجيا ودورها في التعليم", year: "—" },
    { title: "كتاب حياتنا مع الاستغفار", year: "—" },
    { title: "كتيب معلم البشرية", year: "—" },
    { title: "وسم على ساعدي", year: "—" },
    { title: "قصة – حسن التعامل مع الخدم", year: "—" },
    { title: "قصة – الإعاقة سلم الى النجاح", year: "—" },
  ];

  const research = [
    {
      title:
        "تقويم الكفايات الرقمية لمعلّمات تعليم الكبار في ضوء الإطار الأوروبي (DigCompEdu)",
      year: "2023",
    },
    {
      title:
        "توظيف الذكاء الاصطناعي لتعزيز التعليم بالمملكة العربية السعودية ورفع مستوى الطلاب في اختبارات TIMSS",
      year: "2023",
    },
    {
      title:
        "تصور مقترح لتطوير برامج التعليم في المدارس الحدودية عن بعد بالمملكة العربية السعودية",
      year: "2022",
    },
    {
      title:
        "تقويم جودة الأداء الرقمي للمعلّم وفق معايير الجمعية الدولية للتكنولوجيا في التعليم (ISTE)",
      year: "—",
    },
    {
      title:
        "اتجاهات المعلمين نحو استخدام النظم الخبيرة الكمبيوترية ودورها في التعلم الذاتي",
      year: "—",
    },
  ];

  return (
    <section
      id="research"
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
          الأبحاث والمؤلفات
        </motion.h2>

        {/* خط تحت العنوان */}
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-12 mx-auto md:mx-0"></div>

        {/* الكتب */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-purple-700 mb-6 flex items-center gap-2">
            <FiBookOpen /> المؤلفات والكتب
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {books.map((book, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white shadow-md rounded-xl p-5 hover:shadow-xl transition"
              >
                <h4 className="font-semibold text-indigo-700 mb-2">
                  {book.title}
                </h4>
                <span className="text-sm text-gray-500">{book.year}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* الأبحاث */}
        <div>
          <h3 className="text-2xl font-bold text-pink-700 mb-6 flex items-center gap-2">
            <FiFileText /> الأبحاث العلمية
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-6">
            {research.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white shadow-md rounded-xl p-5 hover:shadow-xl transition"
              >
                <h4 className="font-semibold text-indigo-700 mb-2">
                  {item.title}
                </h4>
                <span className="text-sm text-gray-500">{item.year}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
