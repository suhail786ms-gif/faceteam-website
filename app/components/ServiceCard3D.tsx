"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

interface ServiceCard3DProps {
  name: string;
  price: string;
  img: string;
  description: string;
  index: number;
}

export default function ServiceCard3D({ name, price, img, description, index }: ServiceCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xVal = (e.clientX - rect.left) / rect.width - 0.5;
    const yVal = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xVal);
    y.set(yVal);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      className="group relative cursor-pointer"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Glow effect on hover */}
      <div
        className={`absolute -inset-1 rounded-lg transition-opacity duration-500 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "linear-gradient(135deg, #c5a059 0%, #1e3a5f 50%, #c5a059 100%)",
          filter: "blur(15px)",
        }}
      />

      <div className="relative bg-white border border-gray-100 overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500">
        {/* Image with 3D depth */}
        <div className="h-56 overflow-hidden relative">
          <motion.img
            src={img}
            alt={name}
            className="w-full h-full object-cover"
            animate={{
              scale: isHovered ? 1.1 : 1,
              z: isHovered ? 20 : 0,
            }}
            transition={{ duration: 0.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/60 via-transparent to-transparent" />

          {/* Floating price badge */}
          <motion.div
            className="absolute bottom-4 left-4 bg-[#c5a059] text-white px-4 py-2 text-sm font-bold tracking-wider shadow-lg"
            animate={{
              y: isHovered ? -5 : 0,
              z: isHovered ? 30 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {price}
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-8">
          <h3 className="text-xl font-bold text-[#1e3a5f] mb-3 group-hover:text-[#c5a059] transition-colors duration-300">
            {name}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">{description}</p>

          {/* 3D-style button */}
          <motion.div
            className="relative inline-block"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute inset-0 bg-[#1e3a5f] rounded translate-y-1" />
            <button className="relative bg-[#1e3a5f] text-white px-8 py-3 text-xs font-bold tracking-widest hover:bg-[#c5a059] transition-colors duration-300 rounded">
              احجز الآن
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
