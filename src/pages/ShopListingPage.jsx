import FilterSideBar from "@/components/layout/FilterSideBar";
import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";
import NewsLetter from "@/components/sections/NewsLetter";
import ShopList from "@/components/sections/ShopList";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ShopListingPage() {
  const { categoryslug, subcategoryslug } = useParams();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [priceRange, setPriceRange] = useState([25, 1000]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <NavBar />

      <main className="container mx-auto flex flex-col gap-8 px-4 py-10 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 lg:w-74 xl:w-80">
          <FilterSideBar
            categoryslug={categoryslug}
            subcategoryslug={subcategoryslug}
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />
        </aside>

        <section className="min-w-0 flex-1">
          <ShopList
            categoryslug={categoryslug}
            subcategoryslug={subcategoryslug}
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />
        </section>
      </main>

      <NewsLetter />
      <Footer />
    </>
  );
}

export default ShopListingPage;
