"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Show() {
  return (
    <section className="px-6 md:px-16 lg:px-32 py-20 bg-white">
      <div className="max-w-7xl mx-auto pt-0.5">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 pt-0"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-black">
          Made with Care. Built for Everyday Life.
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl">
            Every garment is made with intention from fabric selection to final stitch ensuring lasting quality you can feel every day.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[220px]">

          {/* HERO – HANDMADE PROCESS */}
          <motion.div
            className="relative md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Image
              src="/hand.jpg" // workshop / stitching image
              alt="Handcrafted Process"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-semibold">Handcrafted Quality</h3>
              <p className="text-sm opacity-90 max-w-sm">
                Each piece is carefully constructed by skilled hands,
                not mass-produced.
              </p>
            </div>
          </motion.div>

          {/* MATERIALS */}
          <motion.div
            className="rounded-2xl bg-green-900 p-6 "
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg text-white">
              Premium Fabrics
            </h4>
            <p className="mt-2 text-sm text-white">
              Durable, breathable materials chosen for comfort and longevity.
            </p>
          </motion.div>

          {/* DURABILITY */}
          <motion.div
            className="rounded-2xl bg-green-900 p-6 "
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-lg text-white">
              Built to Last
            </h4>
            <p className="mt-2 text-sm text-white">
              Reinforced stitching and timeless construction
              that holds up over years.
            </p>
          </motion.div>

          {/* DETAIL IMAGE */}
          <motion.div
            className="relative rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Image
              src="/de.jpg" // close-up fabric / stitch image
              alt="Attention to Detail"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/25" />
            <span className="absolute bottom-4 left-4 text-white font-semibold text-sm">
              Attention to Detail
            </span>
          </motion.div>

          {/* EVERYDAY WEAR */}
          <motion.div
            className="rounded-2xl bg-green-900 p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold text-lg text-white">
              Made for Daily Wear
            </h4>
            <p className="mt-2 text-sm text-white">
              Designed to be worn often, styled easily,
              and trusted every day.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
