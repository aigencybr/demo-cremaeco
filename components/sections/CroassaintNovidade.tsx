'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ProductModal } from '@/components/ui/ProductModal'
import { formatPrice } from '@/lib/utils'
import type { MenuItem } from '@/types'

const CROASSAINT_FRANGO: MenuItem = {
  id: 'croassaint-frango-cremoso',
  name: 'Croassaint de Frango Cremoso',
  description: 'Croassaint folhado e crocante, recheado com frango cremoso, requeijão e mussarela maçaricada derretendo em cada mordida',
  price: 35,
  category: 'salgado',
  image_url: '/croassaint-frango.jpg',
  highlight: true,
  position: 83,
}

interface CroassaintNovidadeProps {
  /** 'video' (padrão): vídeo em loop no card. 'foto': foto estática. */
  media?: 'video' | 'foto'
}

export function CroassaintNovidade({ media = 'video' }: CroassaintNovidadeProps) {
  const [open, setOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [loadVideo, setLoadVideo] = useState(false)

  // Só começa a baixar o vídeo quando a dobra está perto de aparecer,
  // pra não competir com o vídeo do Hero no carregamento inicial.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadVideo(true)
          observer.disconnect()
        }
      },
      { rootMargin: '100px 0px' }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !loadVideo) return
    video.muted = true
    video.play().catch(() => {})
  }, [loadVideo])

  const item = CROASSAINT_FRANGO

  return (
    <section className="bg-brand-espresso py-16 md:py-24 px-6 overflow-hidden relative">
      {/* Pattern overlay */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: "url('/PATTERN.png')",
          backgroundRepeat: 'repeat',
          backgroundSize: '320px auto',
        }}
      />

      {/* Brilho quente atrás da foto */}
      <div
        aria-hidden
        className="absolute pointer-events-none left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(201,169,110,0.22) 0%, rgba(122,74,30,0.12) 40%, transparent 70%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto text-center">
        <span className="font-body text-xs tracking-widest uppercase text-brand-gold block mb-1">
          Nova delícia
        </span>
        <h2 className="font-display text-[31px] md:text-[55px] text-brand-cream">
          Croassaint de Frango Cremoso
        </h2>
        <div className="w-10 h-px bg-brand-gold mx-auto mt-2" />

        {/* Card igual aos dos cookies */}
        <article
          className="group rounded-2xl overflow-hidden flex flex-col text-left cursor-pointer max-w-md mx-auto mt-12"
          style={{
            background: 'rgba(26, 18, 10, 0.5)',
            border: '1px solid rgba(201, 169, 110, 0.3)',
          }}
          onClick={() => setOpen(true)}
        >
          {/* Mídia (vídeo ou foto) */}
          <div className="relative aspect-square bg-brand-espresso overflow-hidden">
            {media === 'video' ? (
              <video
                ref={videoRef}
                src={loadVideo ? '/croassaint-frango-card.mp4' : undefined}
                poster="/croassaint-frango-poster.jpg"
                autoPlay
                muted
                loop
                preload="none"
                playsInline
                aria-label={item.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <Image
                src={item.image_url!}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            {/* Category badge */}
            <span className="absolute top-3 left-3 font-body text-xs tracking-widest uppercase text-brand-stone bg-white/90 px-2 py-1 rounded-md">
              Salgado
            </span>
          </div>

          {/* Content */}
          <div className="p-3 flex flex-col flex-1 bg-white">
            <h3 className="font-display text-lg md:text-xl font-bold text-brand-espresso mb-1">
              {item.name}
            </h3>
            <p className="font-body text-xs font-light text-brand-espresso/70 line-clamp-2 mb-3">
              {item.description}
            </p>
            <div className="flex items-center justify-between mt-auto pt-2">
              <p className="font-black text-base text-brand-copper">
                {formatPrice(item.price)}
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Divisor dourado entre esta dobra e os cookies */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'rgba(201, 169, 110, 0.35)' }}
      />

      {open && <ProductModal item={item} onClose={() => setOpen(false)} />}
    </section>
  )
}
