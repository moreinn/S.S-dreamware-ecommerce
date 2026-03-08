"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { collections } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export function CollectionsSection() {
  return (
    <section id="collections" className="bg-background py-20 md:py-28">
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
            Our Collections
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Shop by Category</span>
          </h2>
        </motion.div>

        {/* Collection Cards */}
        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={`#shop`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-muted"
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-primary-foreground/80">
                    {collection.productCount} Products
                  </p>
                  <h3 className="font-serif text-xl font-bold text-primary-foreground md:text-2xl">
                    {collection.name}
                  </h3>
                  <p className="mt-2 text-sm text-primary-foreground/80">
                    {collection.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary-foreground transition-transform group-hover:translate-x-2">
                    <span>Shop Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
