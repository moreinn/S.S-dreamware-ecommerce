"use client";

import { motion } from "framer-motion";
import { products } from "@/lib/data";
import { ProductCard } from "./product-card";

export function ProductsSection() {
  return (
    <section id="shop" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Featured Products
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Our Bestsellers</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Discover our most loved nightwear pieces, crafted with premium fabrics for ultimate comfort
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
