"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { GridTileImage } from "../grid/tile";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Gallery({
  images,
}: {
  images: { src: string; altText: string }[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const imageIndex = searchParams.has("image")
    ? parseInt(searchParams.get("image")!)
    : 0;

  const updateImage = (index: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("image", index);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const nextImageIndex = imageIndex + 1 < images.length ? imageIndex + 1 : 0;
  const previousImageIndex =
    imageIndex === 0 ? images.length - 1 : imageIndex - 1;


  return (
    <form>
      <div className="relative aspect-square h-full max-h-137.5 w-full overflow-hidden">
        {images[imageIndex] && (
          <Image
            className="h-full w-full object-contain"
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            alt={images[imageIndex]?.altText as string}
            src={images[imageIndex]?.src as string}
            priority={true}
          />
        )}

        {images.length > 1 ? (
          <div className="absolute bottom-[15%] flex w-full justify-center">
            <div className="mx-auto flex h-11 items-center rounded-full border border-white bg-neutral-50/80 text-neutral-500 backdrop-blur-sm dark:border-black dark:bg-neutral-900/80">
              <Button
                formAction={() => updateImage(previousImageIndex.toString())}
                aria-label="Previous product image"
              >
                <ArrowLeftIcon className="h-5" />
              </Button>
              <div className="mx-1 h-6 w-px bg-neutral-500"></div>
              <Button
                formAction={() => updateImage(nextImageIndex.toString())}
                aria-label="Next product image"
              >
                <ArrowRightIcon className="h-5" />
              </Button>
            </div>
          </div>
        ) : null}
      </div>

      {images.length > 1 ? (
        <ul className="my-12 flex items-center flex-wrap justify-center gap-2 overflow-auto py-1 lg:mb-0">
          {images.map((image, index) => {
            const isActive = index === imageIndex;

            return (
              <li key={image.src} className="h-20 w-20">
                <Button
                  formAction={() => updateImage(index.toString())}
                  aria-label="Select product image"
                  className="w-full"
                >
                  <GridTileImage
                    alt={image.altText}
                    src={image.src}
                    width={80}
                    height={80}
                    active={isActive}
                  />
                </Button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </form>
  );
}