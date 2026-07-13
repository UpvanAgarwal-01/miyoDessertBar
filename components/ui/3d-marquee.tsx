'use client'

/**
 * @author: @emerald-ui
 * @description: A 3D marquee component that rotates images in a 3D space.
 * @version: 1.0.0
 * @date: 2026-02-12
 * @license: MIT
 * @website: https://emerald-ui.com
 */
import { motion } from 'framer-motion'
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'

function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }

interface ThreeDMarqueeProps {
  images?: string[]
  className?: string
}

const defaultImages = [
  'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80',
  'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
  'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80',
  'https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800&q=80',
  'https://images.unsplash.com/photo-1579954115563-e72bf1a814bd?w=800&q=80',
  'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
  'https://images.unsplash.com/photo-1514849302-984523450e18?w=800&q=80',
  'https://images.unsplash.com/photo-1472555694391-399616d2b38e?w=800&q=80',
  'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&q=80',
  'https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=800&q=80',
  'https://images.unsplash.com/photo-1505252870183-eceeafad76e0?w=800&q=80',
  'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=800&q=80',
]

const ThreeDMarquee = ({
  images = defaultImages,
  className,
}: ThreeDMarqueeProps) => {
  const chunkSize = Math.ceil(images.length / 3)
  const chunks = Array.from({ length: 3 }, (_, colIndex) => {
    const start = colIndex * chunkSize
    return images.slice(start, start + chunkSize)
  })

  return (
    <div
      className={cn(
        'mx-auto block h-[560px] w-full overflow-hidden rounded-md max-xl:h-[480px] max-sm:h-[400px]',
        className
      )}
    >
      <div className='flex h-full w-full items-center justify-center'>
        <div className='aspect-square h-[720px] w-[720px] shrink-0 scale-[1.35] max-xl:h-full max-xl:w-full max-xl:scale-110 max-sm:scale-[1.30]'>
          <div
            style={{ 
              transform: 'rotateX(45deg) rotateY(0deg) rotateZ(45deg)',
              transformStyle: 'preserve-3d'
            }}
            className='relative top-0 right-[-55%] grid h-full w-full origin-top-left grid-cols-3 gap-5 max-xl:-top-[120px] max-xl:right-[-45%] max-sm:top-0 max-sm:gap-2'
          >
            {chunks.map((subarray, colIndex) => (
              <motion.figure
                animate={{ y: colIndex % 2 === 0 ? 60 : -60 }}
                transition={{
                  duration: colIndex % 2 === 0 ? 10 : 15,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
                key={colIndex + 'marquee'}
                className='flex flex-col items-start gap-6 max-sm:gap-3'
              >
                {subarray.map((src, imageIndex) => (
                  <div className='relative w-full aspect-[4/3]' key={imageIndex + src}>
                    <Image
                      className='rounded-lg bg-neutral-100 object-cover select-none dark:bg-neutral-900 shadow-2xl'
                      key={imageIndex}
                      src={src}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      draggable={false}
                      alt={`Dessert ${imageIndex + 1}`}
                    />
                  </div>
                ))}
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThreeDMarquee
