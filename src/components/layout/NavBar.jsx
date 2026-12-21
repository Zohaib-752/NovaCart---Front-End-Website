import React, { useState } from "react";
import MobileMenu from "./MobileMenu";
import logo from "../../assets/images/logoicon.png";
import MyCart from "./MyCart";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import categories from "@/data/Category";

import {
  Search,
  User,
  ChevronRight,
  UserIcon,
  SettingsIcon,
  LogOutIcon,
  LogIn,
} from "lucide-react";

function NavBar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!search.trim()) return;

    navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  const categoryList = categories.map((category) => (
    <DropdownMenuSub key={category.id}>
      {/* Category */}
      <DropdownMenuSubTrigger className="text-gray-600 hover:text-gray-600">
        <Link to={`/category/${category.slug}`}>{category.name}</Link>
      </DropdownMenuSubTrigger>

      {/* Subcategories */}
      <DropdownMenuSubContent className="ml-3 border border-gray-400 bg-white text-gray-600 ring-0">
        {category.subcategories.map((subcategory) => (
          <DropdownMenuItem
            key={subcategory.id}
            render={
              <Link to={`/category/${category.slug}/${subcategory.slug}`}>
                {subcategory.name}
              </Link>
            }
          />
        ))}
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  ));

  return (
    <header className="w-full">
      {/* Top Offer Bar */}
      <div className="flex h-[50px] w-full items-center justify-center bg-black">
        <p className="px-4 text-center text-sm font-light text-white">
          Get 25% OFF on your first order.{" "}
          <Link to="/products" className="font-normal text-white underline">
            Order Now
          </Link>
        </p>
      </div>

      {/* Main Navbar */}
      <nav className="container  mx-auto flex w-full items-center gap-3 px-4 py-4 sm:gap-4 lg:gap-6">
        <div className="flex shrink-0 items-center gap-3">
          <div className="lg:hidden">
            <MobileMenu />
          </div>

          {/* Logo */}
          <Link to="/" className="hidden shrink-0 items-center gap-3 lg:flex">
            <img
              src={logo}
              alt="Novacart Logo"
              className="h-10 w-10 object-contain"
            />

            <span className="hidden text-2xl font-semibold tracking-wide md:block">
              Novacart
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden min-w-0 flex-1 lg:block">
          <NavigationMenu className="max-w-full">
            <NavigationMenuList className="flex gap-4 xl:gap-8 2xl:gap-10">
              {/* Home */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link to="/" />}
                  className="navtext whitespace-nowrap text-lg"
                >
                  Home
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Products */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link to="/products" />}
                  className="navtext whitespace-nowrap text-lg"
                >
                  Products
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Category */}
              <DropdownMenu open={open} onOpenChange={setOpen}>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      className="navtext h-auto whitespace-nowrap px-0 text-lg font-normal hover:bg-transparent"
                    />
                  }
                >
                  Category
                  <ChevronRight
                    className={`ml-2 h-4 w-4 text-black transition-transform duration-200 ${
                      open ? "rotate-90" : ""
                    }`}
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={8}
                  className="w-64 border border-gray-400 bg-white ring-0"
                >
                  {categoryList}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* About */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link to="/about" />}
                  className="navtext whitespace-nowrap text-lg"
                >
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Contact */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link to="/contact" />}
                  className="navtext whitespace-nowrap text-lg"
                >
                  Contact
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-4 sm:gap-5 lg:gap-6">
          {/* Desktop Search */}
          <InputGroup className="hidden lg:flex h-[50px] w-[clamp(180px,18vw,240px)] border-gray-400 focus-within:!border-gray-400 focus-within:!ring-1 focus-within:!ring-gray-400">
            <InputGroupInput
              placeholder="Search Product"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              className="min-w-0 focus-visible:ring-neutral-400"
            />

            <InputGroupAddon
              className="cursor-pointer bg-transparent"
              onClick={handleSearch}
            >
              <Search color="gray" size={28} />
            </InputGroupAddon>
          </InputGroup>

          {/* Cart */}
          <MyCart />

          {/* User */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  className="cursor-pointer text-gray-400 transition-colors hover:text-[#474B57] bg-transparent border-0 p-0 focus:outline-none"
                />
              }
            >
              <User size={28} color="currentColor" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="w-32 rounded-sm border border-gray-400 bg-white text-gray-600 ring-0 shadow-lg mt-2"
            >
              <DropdownMenuItem
                render={
                  <Link to="/login" className="flex gap-2 items-center" />
                }
              >
                <LogIn className="w-4 h-4" />
                Login
              </DropdownMenuItem>
              <DropdownMenuItem
                render={
                  <Link to="/profile" className="flex gap-2 items-center" />
                }
              >
                <UserIcon />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem
                render={
                  <Link to="/settings" className="flex gap-2 items-center" />
                }
              >
                <SettingsIcon /> Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                render={
                  <Link to="/logout" className="flex gap-2 items-center" />
                }
              >
                <LogOutIcon />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>

      {/* Mobile Search */}
      <div className="w-full px-3">
        <InputGroup className="h-[50px] w-full border-gray-400 lg:hidden focus-within:!border-gray-400 focus-within:!ring-1 focus-within:!ring-gray-400">
          <InputGroupInput
            placeholder="Search Product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
            className="min-w-0 focus-visible:ring-neutral-400"
          />

          <InputGroupAddon
            className="cursor-pointer bg-transparent"
            onClick={handleSearch}
          >
            <Search color="gray" size={28} />
          </InputGroupAddon>
        </InputGroup>
      </div>
    </header>
  );
}

export default NavBar;
