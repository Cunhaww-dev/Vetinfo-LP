import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Tour } from '@/components/sections/Tour'
import { Features } from '@/components/sections/Features'
import { ForGuardians } from '@/components/sections/ForGuardians'
import { Audience } from '@/components/sections/Audience'
import { Pricing } from '@/components/sections/Pricing'
import { Faq } from '@/components/sections/Faq'
import { LeadForm } from '@/components/sections/LeadForm'

// Ordem: o produto (topo e telas), o que guarda, o tutor, para quem é,
// quanto custa, dúvidas e a lista de espera.
export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Tour />
        <Features />
        <ForGuardians />
        <Audience />
        <Pricing />
        <Faq />
        <LeadForm />
      </main>
      <Footer />
    </>
  )
}
