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
    description: "رعاية طبية متكاملة تضمن لكم أفضل النتائج بأقصى درجات الراحة.",
  },
  {
    name: "تنظيف الأسنان",
    price: "150 ريال",
    img: "https://images.unsplash.com/photo-1593059080506-517a33f71ed2?auto=format&fit=crop&q=80&w=800",
    description: "رعاية طبية متكاملة تضمن لكم أفضل النتائج بأقصى درجات الراحة.",
  },
  {
    name: "زراعة الأسنان",
    price: "تقنيات حديثة",
    img: "https://images.unsplash.com/photo-1460672985063-6764ac8b9c74?auto=format&fit=crop&q=80&w=800",
    description: "رعاية طبية متكاملة تضمن لكم أفضل النتائج بأقصى درجات الراحة.",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <main className="min-h-screen bg-white text-[#333] font-sans selection:bg-[#c5a059] selection:text-white overflow-x-hidden">
      {/* Top Contact Bar */}
      <motion.div
        className="bg-[#f8f9fa]/80 backdrop-blur-sm py-2 px-10 text-[12px] flex justify-between items-center border-b border-gray-100 text-gray-500 tracking-wide"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        dir="rtl"
      >
        <div className="flex gap-8">
          <span className="flex items-center gap-2">📍 الدمام - حي العزيزية - طريق الخليج</span>
          <span className="flex items-center gap-2" dir="ltr">📞 +966 13 899 1650</span>
        </div>
        <div className="font-bold hover:text-[#c5a059] cursor-pointer transition-colors">ENGLISH</div>
      </motion.div>

      {/* Navigation */}
      <motion.nav
        className="py-6 px-10 flex justify-between items-center bg-white/90 backdrop-blur-md sticky top-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        dir="rtl"
      >
        <div className="text-2xl font-light tracking-[0.2em] text-[#1e3a5f]">
          FACE <span className="font-bold text-[#c5a059]">TEAM</span>
        </div>
        <div className="hidden lg:flex gap-10 text-[13px] font-semibold uppercase tracking-widest text-[#1e3a5f]">
          {["الرئيسية", "عن العيادة", "خدماتنا", "الأطباء"].map((item, i) => (
            <motion.span
              key={item}
              className="hover:text-[#c5a059] transition-colors cursor-pointer relative group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              {item}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-[#c5a059] group-hover:w-full transition-all duration-300" />
            </motion.span>
          ))}
        </div>
        <a
          href="tel:966138991650"
          className="relative group border-2 border-[#1e3a5f] text-[#1e3a5f] px-7 py-2 text-xs font-bold hover:bg-[#1e3a5f] hover:text-white transition-all duration-300"
        >
          <span className="relative z-10">حجز موعد</span>
        </a>
      </motion.nav>

      {/* Hero Section with 3D Scene */}
      <motion.section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
      >
        {/* 3D Background */}
        <Scene3D />

        {/* Gradient overlays */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-white/80 via-white/20 to-white/80 pointer-events-none" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-white/40 via-transparent to-white/40 pointer-events-none" />

        {/* Hero Content */}
        <motion.div
          className="text-center z-10 px-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-extralight text-[#1e3a5f] mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            ابتسامة <span className="font-bold text-[#c5a059]">تليق بك</span>
          </motion.h1>
          <motion.p
            className="max-w-2xl mx-auto text-gray-500 text-lg md:text-xl font-light leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            نجمع بين الخبرة الطبية والتقنيات الحديثة لنمنحكم ابتسامة مشرقة في قلب الدمام.
          </motion.p>
          <motion.div
            className="flex flex-col md:flex-row gap-5 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <motion.button
              className="relative bg-[#1e3a5f] text-white px-12 py-4 text-sm font-bold tracking-widest hover:bg-[#c5a059] transition-all shadow-xl"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(30, 58, 95, 0.3)" }}
              whileTap={{ scale: 0.98 }}
            >
              استكشف الخدمات
            </motion.button>
            <motion.a
              href="https://maps.app.goo.gl/XZNxoz1K7VoJVtCU7"
              target="_blank"
              className="bg-white border border-gray-200 text-gray-500 px-12 py-4 text-sm font-bold tracking-widest hover:border-[#1e3a5f] hover:text-[#1e3a5f] transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              موقعنا في الدمام
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-[#1e3a5f]/30 rounded-full flex justify-center pt-2"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <motion.div
              className="w-1.5 h-1.5 bg-[#c5a059] rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* About Section */}
      <section className="py-32 px-10 max-w-7xl mx-auto" dir="rtl">
        <motion.div
          className="grid md:grid-cols-2 gap-16 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <h2 className="text-4xl font-light text-[#1e3a5f] mb-4">
              عن <span className="font-bold text-[#c5a059]">العيادة</span>
            </h2>
            <div className="h-1 w-20 bg-[#c5a059] mb-8" />
            <p className="text-gray-500 leading-relaxed mb-6">
              نحن فريق متخصص في طب الأسنان التجميلي والtherapeutic، نستخدم أحدث التقنيات والأجهزة لتحقيق أفضل النتائج لمرضانا.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              في عيادة فيس تيم، نؤمن بأن كل ابتسامة فريدة تستحق رعاية متكاملة تجمع بين الجمال والصحة.
            </p>
            <div className="flex gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#c5a059]">+15</div>
                <div className="text-xs text-gray-400 tracking-wider">سنة خبرة</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#c5a059]">+5000</div>
                <div className="text-xs text-gray-400 tracking-wider">مريض سعيد</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#c5a059]">+20</div>
                <div className="text-xs text-gray-400 tracking-wider">طبيب متخصص</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-[#1e3a5f]/10 to-[#c5a059]/10 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                alt="Modern Dental Clinic"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-[#c5a059]/30 rounded-2xl" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#1e3a5f]/5 rounded-2xl" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section with 3D Cards */}
      <section className="py-32 px-10 max-w-7xl mx-auto" dir="rtl">
        <motion.div
          className="text-right mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-4xl font-light text-[#1e3a5f] mb-4">
            خدماتنا <span className="font-bold text-[#c5a059]">المتخصصة</span>
          </h2>
          <div className="h-1 w-20 bg-[#c5a059]" />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, i) => (
            <ServiceCard3D key={i} {...service} index={i} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-10 bg-[#1e3a5f] relative overflow-hidden" dir="rtl">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-[#c5a059] rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-[#c5a059] rounded-full" />
        </div>
        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-light text-white mb-6"
            variants={fadeInUp}
          >
            هل تبحث عن <span className="font-bold text-[#c5a059]">ابتسامة مثالية</span>؟
          </motion.h2>
          <motion.p
            className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            تواصل معنا الآن واحصل على استشارة مجانية مع أفضل أطباء الأسنان في الدمام
          </motion.p>
          <motion.div variants={fadeInUp}>
            <motion.a
              href="tel:966138991650"
              className="inline-block bg-[#c5a059] text-white px-14 py-5 text-sm font-bold tracking-widest hover:bg-white hover:text-[#1e3a5f] transition-all duration-300"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(197, 160, 89, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              احجز موعدك الآن
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f2540] text-white py-20 px-10" dir="rtl">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 border-b border-white/10 pb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="text-xl font-light tracking-[0.2em] mb-6">
              FACE <span className="font-bold text-[#c5a059]">TEAM</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              طريق الخليج، حي العزيزية، الدمام 32424. وجهتكم الأولى لجمال وصحة أسنانكم.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h4 className="font-bold text-[#c5a059] mb-6 uppercase tracking-widest text-xs">ساعات العمل</h4>
            <p className="text-gray-400 text-sm mb-2">السبت - الخميس: 1:00 م - 9:00 م</p>
            <p className="text-gray-400 text-sm">الجمعة: مغلق</p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h4 className="font-bold text-[#c5a059] mb-6 uppercase tracking-widest text-xs">تواصل مباشر</h4>
            <p className="text-gray-400 text-sm mb-2" dir="ltr">+966 13 899 1650</p>
            <p className="text-gray-400 text-sm">info@faceteam.com</p>
          </motion.div>
        </div>
        <div className="text-center mt-10 text-gray-500 text-[10px] tracking-widest uppercase">
          © 2026 Faceteam Dental Clinic. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}