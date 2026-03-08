import { notFound } from "next/navigation";
import { products } from "@/lib/data";
import { ProductDetails } from "@/components/product-details";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  
  if (!product) {
    return {
      title: "Product Not Found | S.S DreamWear",
    };
  }

  return {
    title: `${product.name} | S.S DreamWear`,
    description: product.description,
  };
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Header />
      <ProductDetails product={product} />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
