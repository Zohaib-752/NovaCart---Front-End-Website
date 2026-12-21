import { ChevronDown, X } from "lucide-react";
import React, { useState, useEffect } from "react";
import Products from "@/data/Product";
import categories from "@/data/Category";
import truncateWords from "@/utils/truncateWords";
import { Link, useSearchParams } from "react-router-dom";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function ShopList({
  categoryslug,
  subcategoryslug,
  selectedFilters,
  setSelectedFilters,
  priceRange,
  setPriceRange,
}) {
  window.scrollTo({
    top: 0,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState("default");
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const productsPerPage = 12;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedFilters, categoryslug, subcategoryslug, search]);

  const filteredProducts = Products.filter((product) => {
    // PRICE FILTER
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }
    // Search
    if (search && !product.title.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }

    // URL: /products
    if (!categoryslug) {
      if (selectedFilters.length === 0) {
        return true;
      }

      return selectedFilters.includes(product.categorySlug);
    }

    // URL: /category/categoryslug/subcategoryslug
    if (subcategoryslug) {
      if (selectedFilters.length === 0) {
        return (
          product.categorySlug === categoryslug &&
          product.subcategorySlug === subcategoryslug
        );
      }

      return (
        product.categorySlug === categoryslug &&
        product.subcategorySlug === subcategoryslug &&
        selectedFilters.includes(product.subcategorySlug)
      );
    }

    // URL: /category/categoryslug
    if (selectedFilters.length === 0) {
      return product.categorySlug === categoryslug;
    }

    return (
      product.categorySlug === categoryslug &&
      selectedFilters.includes(product.subcategorySlug)
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "low") {
      return a.price - b.price;
    }

    if (sort === "high") {
      return b.price - a.price;
    }

    return 0;
  });

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  // Filter name
  const getFilterName = (slug) => {
    for (const category of categories) {
      if (category.slug === slug) {
        return category.name;
      }

      const subcategory = category.subcategories?.find(
        (subcategory) => subcategory.slug === slug,
      );

      if (subcategory) {
        return subcategory.name;
      }
    }

    return slug;
  };

  const renderProducts = () => {
    return currentProducts.map((product) => (
      <Link to={`/product-details/${product.slug}`} key={product.id}>
        {/* Image */}
        <div className="bg-[#F6F6F6] pb-6 px-4">
          <img src={product.images[0]} alt={product.title} className="w-full" />
        </div>

        {/* Title */}
        <h2 className="my-3 font-medium">{truncateWords(product.title, 3)}</h2>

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
    <>
      <section>
        <div>
          <h4 className="text-lg font-semibold">Applied Filter</h4>

          <div className="mt-4 flex flex-wrap gap-3">
            {/* Category from URL */}
            {categoryslug && (
              <span className="flex items-center rounded-full border border-gray-300 px-4 py-2 text-md font-semibold">
                {getFilterName(categoryslug)}
              </span>
            )}

            {/* Subcategory from URL */}
            {subcategoryslug && (
              <span className="flex items-center rounded-full border border-gray-300 px-4 py-2 text-md font-semibold">
                {getFilterName(subcategoryslug)}
              </span>
            )}

            {/* Checkbox selected filters */}
            {selectedFilters.map((filter) => (
              <span
                key={filter}
                className="flex items-center rounded-full border border-gray-300 px-4 py-2 text-md font-semibold"
              >
                {getFilterName(filter)}

                <X
                  className="ml-4 cursor-pointer text-gray-400"
                  onClick={() => {
                    setSelectedFilters(
                      selectedFilters.filter((item) => item !== filter),
                    );
                  }}
                />
              </span>
            ))}
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between">
          <p className="text-md text-gray-600">
            Showing {startIndex + 1} - {startIndex + currentProducts.length} of{" "}
            {filteredProducts.length} Results
          </p>

          <div className="relative">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 text-sm text-gray-700 outline-none">
                {sort === "default" && "Sort by"}
                {sort === "low" && "Price: Low to High"}
                {sort === "high" && "Price: High to Low"}

                <span className="text-gray-400">
                  <ChevronDown />
                </span>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-48 rounded-md border border-gray-200 bg-white p-1 shadow-md"
              >
                <DropdownMenuItem
                  onClick={() => setSort("default")}
                  className="cursor-pointer rounded-sm px-3 py-2 text-sm hover:bg-gray-100"
                >
                  Default
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => setSort("low")}
                  className="cursor-pointer rounded-sm px-3 py-2 text-sm hover:bg-gray-100"
                >
                  Price: Low to High
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => setSort("high")}
                  className="cursor-pointer rounded-sm px-3 py-2 text-sm hover:bg-gray-100"
                >
                  Price: High to Low
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-10">
          {renderProducts()}
        </div>
        <div className="my-24">
          {filteredProducts.length > productsPerPage && (
            <Pagination>
              <PaginationContent>
                {/* Previous */}
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 1) {
                        setCurrentPage(currentPage - 1);
                      }
                    }}
                  />
                </PaginationItem>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, index) => {
                  const page = index + 1;

                  return (
                    <PaginationItem key={page}>
                      <PaginationLink
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage(page);
                        }}
                        className={
                          currentPage === page
                            ? "border-none bg-gray-100 text-black/90 rounded-sm"
                            : "border-none"
                        }
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  );
                })}

                {/* Next */}
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < totalPages) {
                        setCurrentPage(currentPage + 1);
                      }
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      </section>
    </>
  );
}

export default ShopList;
