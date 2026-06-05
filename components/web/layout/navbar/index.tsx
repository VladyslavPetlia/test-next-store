import { getMenu } from "@/lib/shopify";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import Link from "next/link";
import LogoSquare from "../../logo-square";
import { Button } from "@/components/ui/button";
import { Menu } from "@/lib/shopify/types";
import Search, { SearchSkeleton } from "./search";
import { ModeToggle } from "./mode-togle";
import CartModal from "../../cart/modal";
import { Skeleton } from "@/components/ui/skeleton";

const {SITE_NAME} = process.env

export async function Navbar(){
  const menu = await getMenu("next-js-frontend-header-menu");

  return (
    <nav className="relative flex items-center justify-between p-4 lg:px-6">
      <div className="block flex-none md:hidden">
        <Suspense fallback={null}>
          <MobileMenu menu={menu} />
        </Suspense>
      </div>
      <div className="flex w-full items-center">
        <div className="flex w-full md:w-1/3">
          <Link 
            href="/"
            prefetch={true}
            className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6"
          >
            <LogoSquare />
            <div className="ml-2 flex-none text-md font-medium uppercase md:hidden lg:block">
              {SITE_NAME}
            </div>
          </Link>
          {menu.length ? (
            <ul className="hidden gap-6 text-sm md:flex md:items-center">
              {menu.map((item: Menu) => (
                <Button key={item.title} variant="ghost">
                  <Link href={item.path} prefetch={true}>
                    {item.title}
                  </Link>
                </Button>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="hidden justify-center md:flex md:w-1/3">
          <Suspense fallback={<SearchSkeleton />}>
            <Search />
          </Suspense>
        </div>
        <div className="absolute top-4.5 right-20">
          <ModeToggle />
        </div>
        <div className="flex justify-end md:w-1/3">
          <Suspense fallback={<Skeleton className="size-6" />}>
            <CartModal />
          </Suspense>
        </div>
      </div>
    </nav>
  )
}