"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function MenswearText() {
  return (
    <section className="px-6 md:px-16 lg:px-32 py-24 bg-white">
      <div className="max-w-6xl mx-auto space-y-10">

        {/* Line 1 */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-wrap items-center gap-4 text-2xl md:text-6xl font-extrabold text-gray-900 leading-tight"
        >
          STYLE
          <span className="relative inline-block w-10 h-10 md:w-14 md:h-14">
            <Image
              src="/hero.png"
              alt=""
              fill
              className="object-cover rounded-full"
            />
          </span>
          THAT DEFINES YOU
        </motion.h2>

        {/* Line 2 */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-wrap items-center gap-4 text-2xl md:text-6xl font-extrabold text-gray-900 leading-tight"
        >
          MENSWEAR
          <span className="italic">REDEFINED</span>
          FOR EVERY OCCASION
        </motion.h2>

        {/* Line 3 */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-wrap items-center gap-4 text-2xl md:text-6xl font-extrabold text-gray-900 leading-tight"
        >
          CONFIDENCE
          <span className="relative inline-block w-12 h-8 md:w-16 md:h-10">
            <Image
              src="/text2.jpg"
              alt=""
              fill
              className="object-cover rounded-lg"
            />
          </span>
          IN EVERY DETAIL
        </motion.h2>

      </div>
    </section>
  );
}
