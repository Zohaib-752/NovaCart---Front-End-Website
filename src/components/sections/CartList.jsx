import React from "react";
import QuantityCounter from "../common/QuantityCounter";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import Colors from "@/data/Colors";
import Sizes from "@/data/Sizes";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

function CartList() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  // Calculate cart items
  const cartList = cart.map((item) => {
    const selectedColor = Colors.find((color) => color.id === item.color);

    const selectedSize = Sizes.find((size) => size.id === item.size);

    return (
      <div
        className="flex mt-8 gap-5"
        key={`${item.productId}-${item.color}-${item.size}`}
      >
        {/* Product Image */}
        <div className="relative w-[120px] h-[120px] shrink-0 bg-[#f6f6f6] flex justify-center items-center rounded-md">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain select-none"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col md:flex-row gap-5 md:items-center md:justify-between w-full">
          <div className="min-w-0">
            <h4 className="text-lg xl:text-2xl font-semibold mb-4">
              {item.title}
            </h4>

            <p className="text-sm mt-1 font-semibold text-gray-600 flex items-center flex-wrap gap-1">
              <span>Color:</span>

              <span
                className="rounded-full h-[10px] w-[10px] inline-block border border-gray-400"
                style={{
                  backgroundColor: selectedColor?.hexCode,
                }}
              />

              <span>-</span>

              <span>Size: {selectedSize?.name}</span>
            </p>
          </div>

          {/* Price, Quantity & Remove */}
          <div className="flex flex-wrap gap-4 sm:gap-5 items-center">
            <span className="font-semibold text-gray-600 shrink-0">
              ${(item.price * item.quantity).toFixed(2)}
            </span>

            <QuantityCounter
              quantity={item.quantity}
              onChange={(value) =>
                updateQuantity(item.productId, item.color, item.size, value)
              }
            />

            <X
              width={38}
              height={38}
              className="bg-[#f6f6f6] p-2 rounded-md text-gray-600 cursor-pointer shrink-0"
              onClick={() =>
                removeFromCart(item.productId, item.color, item.size)
              }
            />
          </div>
        </div>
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
    <section className="container sectionMargin !mt-10">
      <div
        className={`grid grid-cols-1 ${
          cart.length > 0 ? "lg:grid-cols-3" : ""
        } gap-10 lg:gap-16`}
      >
        {/* Cart Items */}
        <div className="col-span-1 lg:col-span-2">
          <h2 className="text-2xl font-semibold">Your Cart</h2>

          <hr className="border border-gray-200 mt-3" />

          {cart.length === 0 ? (
            <div className="py-20 text-center">
              <h3 className="text-2xl font-semibold">Cart Is Empty</h3>

              <p className="mt-2 text-gray-500">
                Looks like you haven't added anything to your cart yet.
              </p>

              <Button onClick={() => navigate("/products")} className="mt-6">
                Continue Shopping
              </Button>
            </div>
          ) : (
            cartList
          )}
        </div>

        {/* Order Summary */}
        {cart.length > 0 && (
          <div className="w-full">
            <Card className="rounded-sm border border-gray-300 ring-0 px-4 py-10">
              <CardHeader>
                <CardTitle className="text-2xl font-semibold">
                  Order Summary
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
                    onClick={() => navigate("/checkout")}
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
        )}
      </div>
    </section>
  );
}

export default CartList;
