"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-4 md:px-12 pt-23 md:pt-18 lg:pt-19 bg-white">
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-3 items-center">

        {/* LEFT CONTENT */}
        <div className="flex flex-col gap-3 lg:gap-2">

          {/* BIG TOP BOX */}
          <motion.div
            className="h-[32vh] sm:h-[38vh] md:h-[50vh] bg-gray-200 rounded-xl p-4 sm:p-6 md:p-8 flex items-center overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex flex-col gap-2">
              <motion.h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-black pb-10 md:pb-25 lg:pb-20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              >
                MENS WEARS <br />FOR EVERYONE<br /> BUT NOT ANYONE
              </motion.h1>

              <motion.p
                className="text-sm sm:text-base md:text-lg leading-snug text-gray-700 font-bold max-w-[95%] pb-2 md:pb-2 lg:pb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
              >
                We craft menswear that blends modern style with everyday comfort. Each piece is carefully curated to ensure a perfect fit and timeless appeal.
              </motion.p>
            </div>
          </motion.div>

     {/* BOTTOM BOXES */}
<div className="grid grid-cols-2 gap-2 sm:gap-2">
  <motion.div
    className="relative aspect-square bg-gray-200 rounded-xl overflow-hidden"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, ease: "easeOut", delay: 0.6 }}
  >
    <Image
      src="/hero1.jpg"
      alt="Hero image"
      width={500}
      height={500}
      className="object-cover w-full h-full rounded-xl"
    />
    {/* Text overlay */}
    <div className="absolute bottom-4 left-4 text-white font-bold text-lg md:text-xl bg-black/40 px-3 py-1 rounded">
      #Insulated
    </div>
  </motion.div>

  <motion.div
    className="relative aspect-square bg-gray-200 rounded-xl overflow-hidden"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, ease: "easeOut", delay: 0.8 }}
  >
    <Image
      src="/hero2.jpg"
      alt="Hero image"
      width={500}
      height={500}
      className="object-cover w-full h-full rounded-xl"
    />
    {/* Text overlay */}
    <div className="absolute bottom-4 left-4 text-white font-bold text-lg md:text-xl bg-black/40 px-3 py-1 rounded">
      #RipStop
    </div>
  </motion.div>
</div>

        </div>
{/* RIGHT CONTENT */}
<motion.div
  className="relative w-full h-[260px] sm:h-[320px] md:h-[87vh] xl:h-[91vh] rounded-xl overflow-hidden"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7, ease: "easeOut", delay: 1 }}
>
  <Image
    src="/hero3.jpg"
    alt="Hero image"
    fill
    className="object-cover rounded-xl"
  />

  {/* Responsive Luxurious CTA Buttons */}
  <div className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 transform -translate-x-1/2 flex flex-row gap-4 sm:gap-10">
    <button className="bg-white/20 backdrop-blur-md border border-white/40 text-white text-sm sm:text-base md:text-lg px-6 sm:px-6 py-2 sm:py-3 rounded-full font-semibold hover:bg-white/30 hover:scale-105 transition-all duration-300 whitespace-nowrap">
      Shop Now
    </button>
    <button className="bg-black/20 backdrop-blur-md border border-black/40 text-white text-sm sm:text-base md:text-lg px-6 sm:px-6 py-2 sm:py-3 rounded-full font-semibold hover:bg-black/30 hover:scale-105 transition-all duration-300 whitespace-nowrap">
      Learn More
    </button>
  </div>
</motion.div>






      </div>
    </section>
  )
}
