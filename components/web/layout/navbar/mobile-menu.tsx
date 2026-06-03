import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "@/lib/shopify/types";
import { Menu as MenuIcon } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import Search, { SearchSkeleton } from "./search";

export default function MobileMenu({menu}: {menu: Menu[]}){
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" aria-label="Open menu">
          <MenuIcon className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation Menu</SheetTitle>
          <SheetDescription>Browse categories and search products</SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="mb-4 mt-14 w-full">
            <Suspense fallback={<SearchSkeleton />}>
              <Search />
            </Suspense>
          </div>
          {menu.length ? (
            <ul className="flex w-full flex-col">
              {menu.map((item: Menu) => (
                <SheetClose asChild key={item.path}>
                  <Link
                    href={item.path}
                    prefetch={true}
                    className="flex h-11 items-center rounded-md border border-input bg-background px-4 text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {item.title}
                  </Link>
                </SheetClose>
              ))}
            </ul>
          ) : null}
        </div>
      </SheetContent>
    </Sheet>
  )
}