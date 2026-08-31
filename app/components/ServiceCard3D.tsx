"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface ServiceCard3DProps {
  name: string;
  price: string;
  img: string;
  description: string;
  index: number;
}

export default function ServiceCard3D({ name, price, img, description, index }: ServiceCard3DProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100">
        {/* Image */}
        <div className="h-52 overflow-hidden relative">
          <img
            src={img}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f2540]/40 via-transparent to-transparent" />
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-[#1e3a5f] px-4 py-1.5 text-xs font-bold rounded-full">
            {price}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-lg font-bold text-[#1e3a5f] mb-2">
            {name}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-5">{description}</p>
          <div className="flex items-center justify-between">
            <span className="text-[#1e3a5f] text-xs font-semibold group-hover:text-[#2a7a5a] transition-colors">
              المزيد ←
            </span>
            <span className="text-[10px] text-gray-400 tracking-wider">احجز موعدك</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
