'use client'

import ImagesGallery from "@/components/ImagesGallery";
import imagesData from '@/data/images.json'
import { useBreakpoint } from "@/hooks/useBreakpoint";

export default function Home() {

  const { lg } = useBreakpoint()

  return (
    <div className="flex flex-col gap-10 border border-neutral-300 w-full xl:max-w-202 mx-auto my-2 p-2">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eaque et vero aliquid, quae est obcaecati recusandae aspernatur labore, ipsa, voluptatem eum modi. Sunt!
      </p>
      <ImagesGallery images={imagesData} />

      {lg && <h1 className="border">hello</h1>}

    </div>
  );
}
