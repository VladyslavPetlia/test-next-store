import Link from "next/link";
import { GridTileImage } from "./grid/tile";
import { getCollectionProducts } from "@/lib/shopify";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";

export async function CarouselMain() {
  // Collections that start with `hidden-*` are hidden from the search page.
  const products = await getCollectionProducts({
    collection: "hidden-homepage-carousel",
  });

  if (!products?.length) return null;

  // Purposefully duplicating products to make the carousel loop and not run out of products on wide screens.
  const carouselProducts = [...products, ...products, ...products];

  return (
    <div className="w-full overflow-hidden pb-6 pt-1">
      <Carousel className="w-full max-w-sm sm:max-w-lg md:max-w-xl lg:max-w-4xl mx-auto">
        <CarouselContent className="-ml-4">
          {carouselProducts.map((product, i) => (
            <CarouselItem key={`${product.handle}${i}`} className="basis-1/2 pl-4 md:basis-1/3 lg:basis-1/3">
              <div className="p-1">
                <Link
                  href={`/product/${product.handle}`}
                  className="relative block aspect-square h-full w-full"
                >
                  <GridTileImage
                    alt={product.title}
                    label={{
                      title: product.title,
                      amount: product.priceRange.maxVariantPrice.amount,
                      currencyCode: product.priceRange.maxVariantPrice.currencyCode,
                    }}
                    src={product.featuredImage?.url}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  />
                </Link>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="translate-y-0" />
        <CarouselNext className="translate-y-0" />
      </Carousel>
    </div>
  );
}