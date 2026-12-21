import React from "react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Link } from "react-router-dom";

import logo from "../../assets/images/logoicon.png";
import { Menu } from "lucide-react";

import categories from "@/data/Category";

function MobileMenu() {
  return (
    <>
      <div className="flex items-center gap-2 w-full lg:w-auto">
        <Sheet>
          <SheetTrigger
            render={
              <Button className="lg:hidden">
                <Menu />
              </Button>
            }
          />

          <SheetContent side="left" className="bg-white border-0">
            <SheetHeader>
              <SheetTitle>
                <div>
                  <Link to="/" className="logo flex items-center gap-2">
                    <img src={logo} alt="logo" />
                    <h1 className="font-semibold text-2xl">NovaCart</h1>
                  </Link>
                </div>
              </SheetTitle>
            </SheetHeader>

            <nav className="mt-4 w-full px-4">
              <div className="flex flex-col items-start gap-4 w-full">
                <Link to="/" className="navtext text-lg">
                  Home
                </Link>

                <Link to="/products" className="navtext text-lg">
                  Products
                </Link>

                <div className="w-full">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="categories" className="border-none">
                      <AccordionTrigger className="navtext text-lg font-normal hover:no-underline !ml-0 ">
                        Category
                      </AccordionTrigger>

                      <AccordionContent>
                        <div className="grid grid-cols-2 gap-3 pt-3">
                          {categories.map((category) => (
                            <Link
                              key={category.id}
                              to={`/category/${category.slug}`}
                              className="flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-4 text-center text-sm font-medium text-gray-700"
                            >
                              {category.name}
                            </Link>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>

                <Link to="/about" className="navtext text-lg">
                  About
                </Link>

                <Link to="/contact" className="navtext text-lg">
                  Contact
                </Link>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
        <div className="flex items-center justify-center gap-2 w-full lg:w-auto lg:justify-start ps-8 lg:ps-0">
          <Link to="/" className="logo">
            <img src={logo} alt="logo" />
          </Link>

          <h1 className="font-semibold text-2xl mr-16">NovaCart</h1>
        </div>
      </div>
    </>
  );
}

export default MobileMenu;
