'use client'

import Image from 'next/image'
import { useHorizontalDragScroll } from '@/hooks/useHorizontalDragScroll'



interface ImageItem {
    url: string
    orientation: string
}

interface ImagesGalleryProps {
    images: ImageItem[]
}

function ImagesGallery({ images }: ImagesGalleryProps) {

    if (!images || images.length === 0) {
        return null
    }


    const { containerRef, dragHandlers } = useHorizontalDragScroll(1)


    return (
        <div className='select-none touch-pan-y'>
            {images.length === 1 ? (
                <div className='overflow-x-auto overflow-y-hidden'>
                    <div
                        className={`relative shrink-0 overflow-hidden rounded-lg ${images[0].orientation === 'portrait'
                            ? 'aspect-3/4 w-full md:max-w-[calc(25%-0.75rem)]'
                            : images[0].orientation === 'landscape'
                                ? 'aspect-video w-full md:max-w-[calc(50%-0.5rem)]'
                                : 'aspect-square w-full md:max-w-[calc(33.3333%-0.6667rem)]'
                            }`}
                    >
                        <Image
                            alt='images'
                            src={images[0].url}
                            fill
                            draggable={false}
                            className='object-cover rounded-lg select-none'
                        />
                    </div>
                </div>
            ) : (
                <div className='flex flex-row gap-4 overflow-x-auto overflow-y-hidden cursor-pointer'
                    ref={containerRef}
                    {...dragHandlers}
                >
                    {images.map((image, index) => (
                        <div
                            key={`${image.url}-${index}`}
                            className={`relative shrink-0 overflow-hidden rounded-lg ${image.orientation === 'portrait'
                                ? 'aspect-3/4 w-full md:max-w-[calc(25%-0.75rem)]'
                                : image.orientation === 'landscape'
                                    ? 'aspect-video w-full md:max-w-[calc(50%-0.5rem)]'
                                    : 'aspect-square w-full md:max-w-[calc(33.3333%-0.6667rem)]'
                                }`}
                        >
                            <Image
                                alt='images'
                                src={image.url}
                                fill
                                draggable={false}
                                className='object-cover rounded-lg select-none'
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ImagesGallery