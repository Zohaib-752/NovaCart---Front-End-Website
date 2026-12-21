import React from "react";
import QuantityCounter from "@/components/common/QuantityCounter";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { ScrollArea } from "@/components/ui/scroll-area";

import { ShoppingCart } from "lucide-react";
import { X } from "lucide-react";
import truncateWords from "@/utils/truncateWords";
import { useCart } from "@/context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import Colors from "@/data/Colors";
import Sizes from "@/data/Sizes";

function MyCart() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const cartList = cart.map((item) => {
    const selectedColor = Colors.find((color) => color.id === item.color);
    const selectedSize = Sizes.find((size) => size.id === item.size);
    return (
      <Card
        key={`${item.productId}-${item.color}-${item.size}`}
        className="w-full max-w-sm max-h-[250px] mb-3 rounded-none ring-0 overflow-hidden"
      >
        <CardHeader className="max-h-[70px] flex gap-4">
          {/* Image */}
          <div className="relative w-[90px] h-[120px] shrink-0 bg-[#f6f6f6] pb-6">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-contain select-none "
            />

            <X
              className="absolute top-0 right-0 bg-gray-200 text-gray-600"
              onClick={() =>
                removeFromCart(item.productId, item.color, item.size)
              }
            />
          </div>

          {/* Product information */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 min-w-0">
              <h3 className="font-semibold text-md truncate">
                {truncateWords(item.title, 2)}
              </h3>

              <small className="mt-1 shrink-0 whitespace-nowrap">
                <span
                  className="rounded-full h-[10px] w-[10px] inline-block mr-1 border border-gray-400"
                  style={{ backgroundColor: selectedColor?.hex }}
                ></span>
                - {selectedSize?.name}
              </small>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <QuantityCounter
                quantity={item.quantity}
                onChange={(value) => {
                  updateQuantity(item.productId, item.color, item.size, value);
                }}
              />

              <span className="font-semibold text-gray-600 shrink-0">
                ${item.price * item.quantity}
              </span>
            </div>
          </div>
        </CardHeader>
      </Card>
    );
  });

  return (
    <Sheet>
      <SheetTrigger
        render={
          <button
            type="button"
            className="text-gray-400 hover:text-[#474B57] transition-colors cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
          />
        }
      >
        <ShoppingCart size={28} color="currentColor" />
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col p-0 bg-white ">
        <SheetHeader className="bg-gray-100">
          <SheetTitle>
            <div className="p-2 ">
              <h2 className="text-2xl font-semibold text-black">
                Shopping Cart
              </h2>
            </div>
          </SheetTitle>
        </SheetHeader>
        <div className="flex min-h-0 flex-1 flex-col ">
          {/* Products */}
          <ScrollArea
            className="flex-1 min-h-0 px-3"
            viewportClassName="scroll-fade"
          >
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[70vh] px-6 text-center">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#f6f6f6] mb-4">
                  <ShoppingCart className="w-7 h-7 text-gray-500" />
                </div>

                <h3 className="text-lg font-semibold">Your cart is empty</h3>

                <p className="text-sm text-gray-500 mt-2">
                  Add some products to get started.
                </p>

                <Button onClick={() => navigate("/products")} className="mt-5">
                  Start Shopping
                </Button>
              </div>
            ) : (
              cartList
            )}
          </ScrollArea>

          {/* Bottom section */}
          {cart.length > 0 && (
            <div className="shrink-0 border-t border-gray-300 bg-white p-3">
              <div className="flex items-center justify-between font-semibold mb-3">
                <span>Total :</span>
                <span>
                  $
                  {cart
                    .reduce(
                      (total, item) => total + item.price * item.quantity,
                      0,
                    )
                    .toFixed(2)}
                </span>
              </div>

              <Button
                onClick={() => navigate("/cart")}
                variant="secondary"
                className="w-full mt-2"
              >
                View Cart
              </Button>

              <Link
                to="/checkout"
                className="text-center block underline text-gray-500 hover:text-gray-700 mt-3"
              >
                View Checkout
              </Link>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MyCart;
