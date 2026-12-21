import React from "react";
import Products from "@/data/Product";
import { Link } from "react-router-dom";

function BestSelling() {
  const productList = Products.slice(0, 4).map((product) => {
    return (
      <Link to={`/product-details/${product.slug}`} key={product.id}>
        <div className="bg-[#F6F6F6] pb-6 px-4">
          <a href="#">
            <img src={product.images[0]} alt={product.title} />
          </a>
        </div>
        <a href="#">
          <h1 className="my-3 font-medium">{product.title}</h1>
        </a>
        <div className="flex gap-3 items-center">
          <p className="border border-[#E6E7E8] rounded-full px-4 py-1">
            {product.Stock}
          </p>
          <p className="font-medium description text-base! ">
            ${product.price}
          </p>
        </div>
      </Link>
    );
  });
  return (
    <>
      <main>
        <section className="container sectionMargin">
          <div className="flex flex-col ">
            <div className="mx-auto flex flex-col gap-1">
              <small className=" description">Shop Now</small>
              <h1 className="text-2xl">Best Selling</h1>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-26 mx-auto">
              {/* product cards will be mapped here */}
              {productList}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default BestSelling;
