import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, Ellipsis } from "lucide-react";
import products from "@/data/Product";
import Colors from "@/data/Colors";
import Sizes from "@/data/Sizes";
import reviews from "@/data/Review";
import QuantityCounter from "@/components/common/QuantityCounter";
import { Button } from "@/components/ui/button";
import Parser from "html-react-parser";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

function ProductDetails({ slug }) {
  const [productData, setProductData] = useState(
    () => products.find((product) => product.slug === slug) || {},
  );

  const { addToCart } = useCart();

  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);
  const [visibleReviews, setVisibleReviews] = useState(3);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    setQuantity(1);
    setSelectedColor("");
    setSelectedSize("");
  }, [productData.id]);

  useEffect(() => {
    const product = products.find((product) => product.slug === slug);
    if (product) {
      setProductData(product);
    }
  }, [slug]);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const availableColors = Colors.filter((color) =>
    productData.availableColors?.includes(color.id),
  );

  const ColorSwatches = availableColors.map((color, index) => (
    <label key={color.id}>
      <input
        type="radio"
        name="color"
        value={color.id}
        className="sr-only peer"
        checked={selectedColor === color.id}
        onChange={() => setSelectedColor(color.id)}
      />
      <span
        className="block w-5 h-5 rounded-full cursor-pointer border border-gray-400 peer-checked:outline peer-checked:outline-offset-2 peer-checked:outline-black"
        style={{
          backgroundColor: color.hex,
        }}
      />
    </label>
  ));

  const SizeOptions = Sizes.map((size, index) => {
    const isAvailable = productData.sizes?.includes(size.id);

    return (
      <label key={size.id}>
        <input
          type="radio"
          name="size"
          value={size.id}
          disabled={!isAvailable}
          className="sr-only peer"
          checked={selectedSize === size.id}
          onChange={() => setSelectedSize(size.id)}
        />
        <span className="block px-4 py-2 border rounded-md cursor-pointer border-gray-300 peer-checked:border-black peer-disabled:opacity-40 peer-disabled:cursor-not-allowed">
          {size.name}
        </span>
      </label>
    );
  });

  // Reviews
  const productReviews = reviews.filter(
    (review) => String(review.productId) === String(productData.id),
  );

  // Similar Products filtered strictly by categoryId (e.g. T-Shirts for T-Shirts, Polos for Polos)
  const similarProducts = products
    .filter(
      (item) =>
        String(item.categoryId) === String(productData?.categoryId) &&
        item.slug !== slug,
    )
    .slice(0, 4);

  // Cart Handler
  const handleAddToCart = () => {
    if (!selectedColor) {
      toast.error("Please select a color.");
      return;
    }

    if (!selectedSize) {
      toast.error("Please select a size.");
      return;
    }
    addToCart(productData, selectedColor, selectedSize, quantity);
  };

  return (
    <>
      {/* Product Hero Section */}
      <section className="container sectionMargin !mt-12">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-30">
          {/* Carousel & Images */}
          <div className="flex flex-col items-center justify-center bg-[#f6f6f6] p-6 rounded-lg">
            <Carousel
              className="w-full max-w-[12rem] sm:max-w-xs"
              setApi={setApi}
            >
              <CarouselContent>
                {productData.images?.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="flex items-center justify-center">
                      <img
                        src={image}
                        alt={productData.title || "Product image"}
                        className="w-full object-contain"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="w-8 h-8 border-none" />
              <CarouselNext className="w-8 h-8 border-none" />
            </Carousel>

            <div className="flex justify-center gap-2 mt-4">
              {productData.images?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    current === index ? "w-5 bg-black" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-4xl font-bold">{productData.title}</h1>

            <div className="flex items-center gap-3 mt-2">
              <span className="flex items-center gap-2 description text-base bg-[#F6F6F6] px-4 py-1 rounded-full">
                <Star height="16" width="16" stroke="0" fill="#5C5F6A" />
                4.2 - 52 Reviews
              </span>
              <span className="border border-[#E6E7E8] rounded-full px-4 py-1">
                {productData.Stock}
              </span>
            </div>

            <h2 className="text-2xl font-bold mt-4">${productData.price}</h2>

            <div className="mt-10">
              <h3 className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-3">
                Available Colors
              </h3>
              <div className="flex gap-3">{ColorSwatches}</div>
            </div>

            <div className="mt-10">
              <h3 className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-3">
                Select Size
              </h3>
              <div className="flex flex-wrap gap-3">{SizeOptions}</div>
            </div>

            <div className="mt-10">
              <h3 className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-3">
                Quantity
              </h3>
              <div className="flex gap-3">
                <QuantityCounter
                  className="px-6 py-1"
                  quantity={quantity}
                  onChange={setQuantity}
                />
              </div>
            </div>

            <div className="mt-10">
              <Button
                variant="secondary"
                className="w-[40%]"
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>
              <p className="description !text-sm mt-1">
                - free shipping on orders over $
                {productData.freeShippingThreshold}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section: Details & Reviews */}
      <section className="container sectionMargin">
        <Tabs
          defaultValue="details"
          data-orientation="vertical"
          className="flex flex-col lg:flex-row gap-5 items-center justify-center"
        >
          <TabsList className="bg-transparent flex !flex-row lg:!flex-col gap-4 border-0 w-full lg:w-[20%] ">
            <TabsTrigger
              value="details"
              className="bg-gray-100 w-full justify-start items-center pl-3 pr-8 py-3"
            >
              <Ellipsis className="text-[#5C5F6A]" stroke="#5C5F6A" /> Details
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="bg-gray-100 w-full justify-start items-center pl-3 pr-8 py-3"
            >
              <Star
                className="text-[#5C5F6A]"
                stroke="#5C5F6A"
                strokeWidth="2"
                height="16"
                width="16"
              />
              Reviews
            </TabsTrigger>
          </TabsList>

          {/* Details Content */}
          <TabsContent value="details" className="w-full">
            <Card className="ring-0">
              <CardHeader className="mb-7">
                <CardTitle>
                  <h2 className="text-2xl">Detail</h2>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="description">
                  {productData.details?.description
                    ? Parser(productData.details.description)
                    : null}
                </p>
                <ul className="mt-18">
                  {productData.details?.features?.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 description"
                    >
                      <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Content */}
          <TabsContent value="reviews" className="w-full">
            <Card className="ring-0">
              <CardHeader className="mb-4">
                <CardTitle className="flex flex-col gap-3">
                  <h2 className="text-2xl">Reviews</h2>
                  <div className="flex gap-3 items-center">
                    <span className="text-3xl font-bold">
                      {productData.rating || "0.0"}
                    </span>
                    <small className="text-gray-500 text-sm">
                      - {productReviews.length} Reviews
                    </small>
                  </div>
                  <div>
                    <Dialog>
                      <DialogTrigger
                        render={
                          <Button
                            variant="outline"
                            className="mt-5 rounded-sm px-10 py-6 text-black"
                          />
                        }
                      >
                        Write a Review
                      </DialogTrigger>

                      <DialogContent className="w-[calc(100vw-2rem)] max-w-[380px] gap-0 rounded-lg bg-white p-0 border-0 ring-0 shadow-lg">
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-gray-300 px-8 py-6">
                          <DialogTitle className="text-lg font-semibold">
                            Write Review
                          </DialogTitle>
                        </div>

                        {/* Form */}
                        <div className="space-y-5 px-8 py-8">
                          {/* Email */}
                          <div className="space-y-1.5">
                            <Label
                              htmlFor="email"
                              className="text-lg font-normal text-gray-700"
                            >
                              Email
                            </Label>
                            <Input
                              id="email"
                              type="email"
                              className="h-9 w-full rounded-md border-gray-200"
                            />
                          </div>

                          {/* Full Name */}
                          <div className="space-y-1.5">
                            <Label
                              htmlFor="name"
                              className="text-lg font-normal text-gray-700"
                            >
                              Full name
                            </Label>
                            <Input
                              id="name"
                              className="h-9 w-full rounded-md border-gray-200"
                            />
                          </div>

                          {/* Review */}
                          <div className="space-y-1.5">
                            <Label
                              htmlFor="review"
                              className="text-lg font-normal text-gray-700"
                            >
                              Review
                            </Label>
                            <Textarea
                              id="review"
                              className="h-[104px] w-full resize-none rounded-md border-gray-200"
                            />
                          </div>

                          {/* Stars */}
                          <div className="flex items-center gap-1 mt-3">
                            {[...Array(5)].map((_, index) => (
                              <Star
                                key={index}
                                className="h-4 w-4 text-gray-500"
                                fill={
                                  index < 4 ? "currentColor" : "transparent"
                                }
                                stroke="currentColor"
                                strokeWidth="2"
                              />
                            ))}
                          </div>

                          {/* Submit */}
                          <Button variant="secondary" className="w-full">
                            Submit Your Review
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardTitle>
              </CardHeader>

              <CardContent className="text-sm text-muted-foreground">
                <hr className="w-full border-gray-300 mb-6" />
                {productReviews.length === 0 ? (
                  <p className="text-gray-500">
                    No reviews yet for this product.
                  </p>
                ) : (
                  <div className="flex flex-col gap-6">
                    {productReviews.slice(0, visibleReviews).map((review) => (
                      <div key={review.id} className="flex gap-5 mb-5">
                        <div className="flex-shrink-0">
                          <img
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                              review.user,
                            )}&background=F0F1FF&color=4078FF&size=50&rounded=true`}
                            alt={review.user}
                            className="w-12 h-12 rounded-full"
                          />
                        </div>
                        <div className="w-full">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-semibold text-gray-900">
                              {review.user}
                            </h3>
                            <div className="flex items-center justify-end gap-1">
                              {[...Array(5)].map((_, index) => {
                                const isFilled = index < review.rating;
                                return (
                                  <Star
                                    key={index}
                                    className="text-[#5C5F6A]"
                                    fill={isFilled ? "#5C5F6A" : "transparent"}
                                    stroke="#5C5F6A"
                                    strokeWidth="2"
                                    height="16"
                                    width="16"
                                  />
                                );
                              })}
                            </div>
                          </div>
                          <p className="text-xs text-gray-400 mt-1">
                            {review.date}
                          </p>
                          <p className="description mt-3 text-gray-700">
                            {review.comment}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {productReviews.length > 3 &&
                  (visibleReviews < productReviews.length ? (
                    <Button
                      variant="outline"
                      className="mt-8 text-gray-400 flex justify-center mx-auto rounded-sm px-10 py-6"
                      onClick={() =>
                        setVisibleReviews((prev) =>
                          Math.min(prev + 3, productReviews.length),
                        )
                      }
                    >
                      Load More Reviews
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      className="mt-8 text-gray-400 flex justify-center mx-auto rounded-sm px-10 py-6"
                      onClick={() => setVisibleReviews(3)}
                    >
                      Show Less
                    </Button>
                  ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* You May Also Like Section */}
      {similarProducts.length > 0 && (
        <section className="container sectionMargin">
          <div className="flex flex-col">
            <div className="flex flex-col gap-1">
              <h2 className="text-3xl font-bold">You might also like</h2>
              <small className="description text-sm uppercase tracking-wider">
                Similar Products
              </small>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-12">
              {similarProducts.map((product) => (
                <Link
                  to={`/product-details/${product.slug}`}
                  key={product.id}
                  className="group cursor-pointer"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  <div className="bg-[#F6F6F6] pb-6 px-4 rounded-md flex items-center justify-center overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="my-3 font-medium text-gray-900 group-hover:text-black line-clamp-1">
                    {product.title}
                  </h3>
                  <div className="flex gap-3 items-center">
                    <span className="border border-[#E6E7E8] text-xs rounded-full px-3 py-1">
                      {product.Stock}
                    </span>
                    <span className="font-semibold text-gray-800 text-sm">
                      ${product.price}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default ProductDetails;
