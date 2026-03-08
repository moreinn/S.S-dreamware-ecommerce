"use client";

import { motion } from "framer-motion";
import { Factory, Warehouse, Sparkles, IndianRupee } from "lucide-react";

const features = [
  {
    icon: Factory,
    title: "Direct Manufacturer",
    description: "Buy directly from the source with no middlemen, ensuring the best quality at competitive prices.",
  },
  {
    icon: Warehouse,
    title: "Wholesale & Retail",
    description: "Whether you need one piece or bulk orders, we cater to both individual and business customers.",
  },
  {
    icon: Sparkles,
    title: "Premium Fabric Quality",
    description: "Only the finest cotton, satin, and blended fabrics are used for ultimate comfort and durability.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description: "Factory-direct pricing means you get premium quality nightwear without the premium price tag.",
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-background py-20 md:py-28">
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
            Our Promise
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Why Choose Us</span>
          </h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent transition-colors group-hover:bg-primary">
                <feature.icon className="h-8 w-8 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
