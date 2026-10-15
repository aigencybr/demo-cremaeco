import { getHighlightedItems } from '@/lib/menu'
import { Hero } from '@/components/sections/Hero'
import { OrderNotice } from '@/components/sections/OrderNotice'
import { About } from '@/components/sections/About'
import { MenuPreview } from '@/components/sections/MenuPreview'
import { CroassaintNovidade } from '@/components/sections/CroassaintNovidade'
import { CookiesCrema } from '@/components/sections/CookiesCrema'
import { Hours } from '@/components/sections/Hours'
import { Location } from '@/components/sections/Location'

export default function HomePage() {
  const highlights = getHighlightedItems(6)

  return (
    <main>
      <Hero />
      <OrderNotice />
      <CroassaintNovidade media={process.env.NEXT_PUBLIC_CROASSAINT_MEDIA === 'foto' ? 'foto' : 'video'} />
      <CookiesCrema />
      <MenuPreview items={highlights} />
      <About />
      <Hours />
      <Location />
    </main>
  )
}
