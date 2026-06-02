import { CarouselMain } from "@/components/web/carousel";
import { ThreeItemGrid } from "@/components/web/grid/three-items";
import Footer from "@/components/web/layout/footer";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <ThreeItemGrid />
      <CarouselMain />
      <Footer />
    </>
  );
}
