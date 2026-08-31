"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import ServiceCard3D from "./components/ServiceCard3D";

const Scene3D = dynamic(() => import("./components/Scene3D"), { ssr: false });

const services = [
  {
    name: "تبييض الأسنان",
    price: "600 ريال",
    img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    description: "تبييض متقدم بتقنية الليزر لإبتسامة ناصعة البياض في جلسة واحدة.",
  },
  {
    name: "زراعة الأسنان",
    price: "تقنيات حديثة",
    img: "https://images.unsplash.com/photo-1460672985063-6764ac8b9c74?auto=format&fit=crop&q=80&w=800",
    description: "زراعة بتقنية البصمة ثلاثية الأبعاد للحصول على نتيجة طبيعية 100%.",
  },
  {
    name: "تقويم الأسنان",
    price: "تقنيات حديثة",
    img: "https://images.unsplash.com/photo-1593059080506-517a33f71ed2?auto=format&fit=crop&q=80&w=800",
    description: "تقويم شفاف أو سيليكوني غير مرئي للحصول على ابتسامة متناسقة.",
  },
];

const doctors = [
  {
    name: "د. أحمد الراشد",
    specialty: "طب الأسنان التجميلي",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400",
    experience: "+15 سنة خبرة",
  },
  {
    name: "د. سارة المنصور",
    specialty: "تقويم الأسنان",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    experience: "+12 سنة خبرة",
  },
  {
    name: "د. محمد العلي",
    specialty: "زراعة الأسنان",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    experience: "+10 سنة خبرة",
  },
];

const testimonials = [
  {
    name: "فاطمة العلي",
    text: "تجربة ممتازة في عيادة فيس تيم. الدكتور أحمد شرح لي كل خطوة بوضوح والنتيجة فاقت توقعاتي.",
    rating: 5,
  },
  {
    name: "خالد الشمري",
    text: "أفضل عيادة أسنان في الدمام. الخدمة احترافية والنتائج مبهرة. أنصح الجميع بزيارتهم.",
    rating: 5,
  },
  {
    name: "نورة الحربي",
    text: "كنت خائفة من زراعة الأسنان لكن الفريق الطبي جعلني أشعر بالراحة. النتيجة ممتازة جداً.",
    rating: 5,
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <main className="min-h-screen bg-white text-[#333] font-sans selection:bg-[#1e3a5f] selection:text-white overflow-x-hidden">

      {/* Top Contact Bar */}
      <div className="bg-[#0f2540] py-2.5 px-10 text-[11px] flex justify-between items-center text-gray-400 tracking-wide" dir="rtl">
        <div className="flex gap-8">
          <span className="flex items-center gap-2">📍 الدمام - حي العزيزية - طريق الخليج</span>
          <span className="flex items-center gap-2" dir="ltr">📞 +966 13 899 1650</span>
        </div>
        <div className="flex gap-6">
          <span className="hover:text-white cursor-pointer transition-colors">العربية</span>
          <span className="text-[#2a7a5a] font-semibold cursor-pointer">ENGLISH</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="py-5 px-10 flex justify-between items-center bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100" dir="rtl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#1e3a5f] rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">FT</span>
          </div>
          <div className="text-xl font-bold tracking-tight text-[#1e3a5f]">
            FACE<span className="text-[#2a7a5a]">TEAM</span>
          </div>
        </div>
        <div className="hidden lg:flex gap-8 text-[13px] font-medium text-gray-600">
          {["الرئيسية", "عن العيادة", "خدماتنا", "أطباؤنا", "آراء المرضى", "تواصل معنا"].map((item) => (
            <span key={item} className="hover:text-[#1e3a5f] transition-colors cursor-pointer relative group">
              {item}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-[#2a7a5a] group-hover:w-full transition-all duration-300" />
            </span>
          ))}
        </div>
        <a href="tel:966138991650" className="bg-[#2a7a5a] text-white px-6 py-2.5 text-xs font-bold rounded-lg hover:bg-[#1e3a5f] transition-all duration-300 shadow-sm">
          احجز موعد
        </a>
      </nav>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-[#f0f5fa] to-white"
        style={{ opacity: heroOpacity, y: heroY }}
      >
        <Scene3D />

        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-white/60 via-transparent to-white/80 pointer-events-none" />

        <motion.div
          className="text-center z-10 px-6 max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#2a7a5a]/10 text-[#2a7a5a] px-4 py-1.5 rounded-full text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 bg-[#2a7a5a] rounded-full animate-pulse" />
            عيادة أسنان متخصصة في الدمام
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-[#0f2540] mb-6 leading-tight">
            ابتسامة <span className="text-[#2a7a5a]">صحيحة</span>
            <br />
            تبدأ من هنا
          </h1>

          <p className="max-w-xl mx-auto text-gray-500 text-lg font-light leading-relaxed mb-10">
            نقدم رعاية أسنان شاملة بأحدث التقنيات الطبية لضمان صحة وجمال ابتسامتك.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <motion.a
              href="tel:966138991650"
              className="bg-[#0f2540] text-white px-10 py-4 text-sm font-bold tracking-wide hover:bg-[#1e3a5f] transition-all shadow-lg rounded-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              احجز استشارة مجانية
            </motion.a>
            <motion.a
              href="#services"
              className="bg-white border border-gray-200 text-gray-600 px-10 py-4 text-sm font-bold tracking-wide hover:border-[#1e3a5f] hover:text-[#1e3a5f] transition-all rounded-lg"
              whileHover={{ scale: 1.02 }}
            >
              استكشف خدماتنا
            </motion.a>
          </div>

          {/* Trust badges */}
          <div className="flex justify-center gap-10 mt-14 text-center">
            {[
              { num: "+15", label: "سنة خبرة" },
              { num: "+5000", label: "مريض سعيد" },
              { num: "98%", label: "نسبة الرضا" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-[#1e3a5f]">{stat.num}</div>
                <div className="text-[10px] text-gray-400 tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="w-5 h-8 border-2 border-gray-300 rounded-full flex justify-center pt-1.5">
            <motion.div
              className="w-1 h-1.5 bg-gray-400 rounded-full"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat
