"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function AboutSection() {
  return (
    <section id="about" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-square overflow-hidden rounded-3xl bg-muted lg:aspect-[4/5]"
          >
            <Image
              src="/images/collection-premium.jpg"
              alt="About S.S DreamWear"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
              Our Story
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              <span className="text-balance">About S.S DreamWear</span>
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                S.S DreamWear is a manufacturer of comfortable and stylish women&apos;s 
                nightwear. We specialize in producing high-quality night dresses designed 
                for elegance, softness, and durability.
              </p>
              <p className="leading-relaxed">
                We supply both wholesale and retail customers at the best prices, bringing 
                comfort and style to every wardrobe. Our commitment to quality and customer 
                satisfaction has made us a trusted name in women&apos;s sleepwear.
              </p>
              <p className="leading-relaxed">
                From premium cotton to luxurious satin, we carefully select each fabric to 
                ensure our nightwear provides the perfect balance of comfort and elegance 
                for a restful night&apos;s sleep.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="#shop">Shop Now</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8"
              >
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
                  Contact Us
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
