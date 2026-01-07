"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const essentials = [
  {
    name: "Cord Shirt",
    benefit: "Soft, durable corduroy for casual and formal wear",
    price: "$55",
    image: "/co.jpg",
  },
  {
    name: "CPO Shirt",
    benefit: "Classic military-style shirt with versatile fit",
    price: "$60",
    image: "/cop.jpg",
  },
  {
    name: "Summer T-Shirt",
    benefit: "Comfortable everyday essential",
    price: "$25",
    image: "/so.jpg",
  },
  {
    name: "T-Shirt",
    benefit: "Soft cotton for effortless style",
    price: "$20",
    image: "/t.jpg",
  },
  {
    name: "Cardigan",
    benefit: "Warm, cozy layering piece",
    price: "$70",
    image: "/car.jpg",
  },
  {
    name: "Jacket",
    benefit: "Lightweight yet stylish outerwear",
    price: "$120",
    image: "/jack.jpg",
  },
];

export default function ShopEssentials() {
  return (
    <section className="px-6 md:px-16 lg:px-32 py-20 bg-gray-50 pt-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-black text-left">
          Shop Essentials
        </h2>
        <p className="mt-4 text-gray-700 text-lg md:text-xl text-left">
          Curated menswear staples for every wardrobe. Click on an item to explore.
        </p>
      </motion.div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {essentials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
          >
            {/* Product Image */}
            <div className="relative w-full h-64">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover rounded-t-2xl"
              />
            </div>

            {/* Product Info */}
            <div className="p-4">
              <h3 className="font-semibold text-lg text-black">{item.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{item.benefit}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-bold text-black">{item.price}</span>
                <button className="bg-black text-white px-3 py-1 rounded-lg text-sm hover:bg-[#5C473C] transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
