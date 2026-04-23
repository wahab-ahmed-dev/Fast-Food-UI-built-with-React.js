"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import favicon from "@/app/assets/images/KFC.png";
import { navlinks } from "@/app/assets/navlinks.js";

export default function Menubar() {
  const [open, setOpen] = useState(false);

  // Dummy navlinks for now
  

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-black">
      <div className="px-2 md:px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-[240px] sm:w-[300px]"
              aria-label="navigation"
            >
              <nav className="flex flex-col gap-4 px-2 py-4">
                <Link
                  href="/"
                  className="text-xl font-bold"
                  onClick={() => setOpen(false)}
                >
                  KFC
                </Link>

                <hr className="h-1 bg-primary" />
                {navlinks.map((navlink) => (
                  <Link
                    key={navlink.id}
                    href={navlink.url}
                    className="text-lg font-medium"
                    onClick={() => setOpen(false)}
                  >
                    {navlink.title}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <Link href="/">
            <Image
              src={favicon}
              alt="KFC"
              width={566}
              height={330}
              className="w-16 aspect-video object-contain"
              sizes="64px"
            />
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/menu"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Menu
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4 ">
  <Link
    href="/cart"
    className="relative flex items-center text-sm font-medium transition-colors hover:text-primary hover:bg-black"
  >
    <ShoppingCart className="h-5 w-5" />
    <span className="absolute -top-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-black text-xs">
      2
    </span>
  </Link>
  <Button
    size="sm"
    variant="default"
    className="bg-red-600 hover:bg-red-700 text-red-400"
  >
    Login
  </Button>
</div>

        </div>
     
    </header>
  );
}
