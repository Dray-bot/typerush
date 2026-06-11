"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import TypingBox from "@/components/TypingBox";

export default function Home() {
  const [start, setStart] = useState(false);

  if (start) return <TypingBox />;

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#f8fafc] relative overflow-hidden">

      {/* soft glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#dbeafe,transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center z-10"
      >

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-7xl font-extrabold text-gray-900"
        >
          TypeRush
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 mt-3 text-lg font-medium"
        >
          speed under pressure
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setStart(true)}
          className="mt-10 px-10 py-3 rounded-2xl bg-black text-white font-semibold shadow-lg"
        >
          start rush
        </motion.button>

      </motion.div>

      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ repeat: Infinity, duration: 2.8 }}
        className="absolute bottom-10 text-gray-500 text-sm"
      >
        focus mode active
      </motion.div>

    </div>
  );
}