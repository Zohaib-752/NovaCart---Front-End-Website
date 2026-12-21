import React from "react";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import Products from "@/data/Product";

function ProductHomeTabs() {
  const featuredProducts = Products.slice(0, 4);
  const latestProducts = Products.slice(4, 8);

  const renderProducts = (products) => {
    return products.map((product) => (
      <Link to={`/product-details/${product.slug}`} key={product.id}>
        {/* Image */}
        <div className="bg-[#F6F6F6] pb-6 px-4">
          <img src={product.images[0]} alt={product.title} className="w-full" />
        </div>

        {/* Title */}
        <h2 className="my-3 font-medium">{product.title}</h2>

        {/* Stock + Price */}
        <div className="flex gap-3 items-center">
          <span className="border border-[#E6E7E8] rounded-full px-4 py-1">
            {product.Stock}
          </span>

          <p className="font-medium description !text-base">${product.price}</p>
        </div>
      </Link>
    ));
  };

  return (
    <main>
      <section className="container mx-auto sectionMargin">
        <Tabs defaultValue="featured" className="flex flex-col items-center">
          {/* Tabs */}
          <TabsList className="flex gap-3">
            <TabsTrigger
              value="featured"
              className="text-neutral-500 focus:!text-black focus:border-gray-400 rounded-full !px-6 !py-2 "
            >
              Featured
            </TabsTrigger>

            <TabsTrigger
              value="latest"
              className="text-neutral-500 focus:!text-black focus:border-gray-400 rounded-full !px-6 !py-2"
            >
              Latest
            </TabsTrigger>
          </TabsList>

          {/* Featured */}
          <TabsContent value="featured">
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-20">
              {renderProducts(featuredProducts)}
            </div>
          </TabsContent>

          {/* Latest */}
          <TabsContent value="latest">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-20">
              {renderProducts(latestProducts)}
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </main>
  );
}

export default ProductHomeTabs;
