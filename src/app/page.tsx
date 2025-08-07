import { desc } from "drizzle-orm";
import Image from "next/image";

import CategorySelector from "@/components/commun/category-selector";
import Footer from "@/components/commun/footer";
import Header from "@/components/commun/header";
import ProductList from "@/components/commun/product-list";
import { db } from "@/db";
import { productTable } from "@/db/schema";

import PartnerBrands from "./components/partner-brands";

const Home = async () => {
  const products = await db.query.productTable.findMany({
    with: {
      variants: true,
    },
  });

  const nearlyCreatedProducts = await db.query.productTable.findMany({
    orderBy: [desc(productTable.createdAt)],
    with: {
      variants: true,
    },
  });
  const categories = await db.query.categoryTable.findMany({});

  return (
    <>
      <Header />
      <div className="space-y-6">
        <div className="px-5">
          <Image
            src="/banner-01.png"
            alt="Leve uma vida  com estilo"
            height={0}
            width={0}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>
        <div>
          <PartnerBrands></PartnerBrands>
        </div>
        <div className="px-5">
          <ProductList products={products} title="Mais vendidos" />
        </div>

        <div className="px-5">
          <CategorySelector categories={categories} />
        </div>
        <div className="px-5">
          <Image
            src="/banner-02.png"
            alt="Leve uma vida  com estilo"
            height={0}
            width={0}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>

        <ProductList products={nearlyCreatedProducts} title="Novos Produtos" />
        <Footer />
      </div>
    </>
  );
};

export default Home;
