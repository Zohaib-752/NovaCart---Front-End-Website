import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";

function CheckOutSection() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const cartProductsImg = cart.slice(0, 4).map((item) => {
    return (
      <div
        key={`${item.productId}-${item.color}-${item.size}`}
        className="bg-gray-200 rounded-full overflow-hidden p-2 shrink-0"
      >
        <img
          src={item.image}
          alt={item.title || item.name || "Product"}
          className="w-[24px] h-[24px] object-contain"
        />
      </div>
    );
  });

  // Calculations
  const subTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const taxPercentage = 5;

  const shipping = subTotal > 100 ? 0 : 10;

  const taxAmount = subTotal * (taxPercentage / 100);

  const total = subTotal + shipping + taxAmount;

  return (
    <>
      <section className="container sectionMargin !mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
          <div className="border-b pb-10 lg:pb-0 lg:border-b-0 lg:border-r border-gray-300 lg:pr-16 col-span-1 lg:col-span-2 px-0 lg:px-10">
            <h4 className="text-2xl font-semibold mb-8">Shipping Address</h4>

            <div className="w-full">
              <div className="grid grid-cols-1 gap-5">
                {/* Street Address */}
                <div className="space-y-2">
                  <Label htmlFor="streetAddress">Street Address</Label>

                  <Input
                    id="streetAddress"
                    type="text"
                    className="h-9 rounded-md"
                  />
                </div>

                {/* City + State */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>

                    <Input id="city" type="text" className="h-9 rounded-md" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>

                    <Input id="state" type="text" className="h-9 rounded-md" />
                  </div>
                </div>

                {/* Zip + Country */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">Zip Code</Label>

                    <Input
                      id="zipCode"
                      type="text"
                      className="h-9 rounded-md"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>

                    <Input
                      id="country"
                      type="text"
                      className="h-9 rounded-md"
                    />
                  </div>
                </div>

                {/* Email + Full Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>

                    <Input id="email" type="email" className="h-9 rounded-md" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>

                    <Input
                      id="fullName"
                      type="text"
                      className="h-9 rounded-md"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full">
            <Card className="ring-0 w-full">
              <CardHeader>
                <CardTitle className="text-2xl font-semibold">
                  Your Order
                  <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
                    <div className="flex flex-wrap items-center gap-4">
                      {cartProductsImg}
                    </div>

                    <div>
                      <Button
                        variant="outline"
                        className="rounded-md border-2 border-gray-300 px-6 py-5 text-gray-600"
                        onClick={() => {
                          navigate("/cart");
                        }}
                      >
                        Edit Cart
                      </Button>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>

              <CardContent>
                <div className="flex flex-col mt-5">
                  <div className="flex flex-col gap-3">
                    {/* Subtotal */}
                    <div className="flex justify-between gap-4">
                      <span className="font-semibold text-gray-500">
                        Subtotal
                      </span>

                      <span className="font-semibold">
                        ${subTotal.toFixed(2)}
                      </span>
                    </div>

                    {/* Shipping */}
                    <div className="flex justify-between gap-4">
                      <span className="font-semibold text-gray-500">
                        Shipping
                      </span>

                      <span className="font-semibold">
                        {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>

                    {/* Tax */}
                    <div className="flex justify-between gap-4">
                      <span className="font-semibold text-gray-500">Tax</span>

                      <span className="font-semibold">
                        ${taxAmount.toFixed(2)}
                      </span>
                    </div>

                    <hr className="my-3 border border-gray-200" />

                    {/* Total */}
                    <div className="flex justify-between gap-4">
                      <span className="font-semibold text-gray-500">Total</span>

                      <span className="font-semibold">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Checkout */}
                  <Button
                    onClick={() => navigate("/order-success")}
                    variant="secondary"
                    className="w-full mt-8"
                  >
                    Checkout
                  </Button>

                  {/* Continue Shopping */}
                  <Button
                    onClick={() => navigate("/products")}
                    variant="ghost"
                    className="w-full mt-6 text-gray-800 font-bold text-md border-none underline hover:bg-none"
                  >
                    Continue Shopping
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}

export default CheckOutSection;
