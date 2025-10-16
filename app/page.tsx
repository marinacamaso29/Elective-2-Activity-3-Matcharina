import Link from "next/link"
import { ArrowRight, Sparkles, Heart, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8 bg-background">
        <div className="absolute top-10 left-10 w-32 h-8 grid grid-cols-8 gap-0 opacity">
          {[...Array(8)].map((_, i) => (
            <div key={i} className={i % 2 === 0 ? "bg-primary" : "bg-transparent"} />
          ))}
        </div>
        <div className="absolute top-10 right-10 w-32 h-8 grid grid-cols-8 gap-0 opacity">
          {[...Array(8)].map((_, i) => (
            <div key={i} className={i % 2 === 0 ? "bg-primary" : "bg-transparent"} />
          ))}
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance mb-8 text-primary">
              awaken the calm within
            </h1>
            <p className="text-xl md:text-2xl text-foreground leading-relaxed max-w-2xl mx-auto mb-12">
              your go-to spot for cozy sips, good bites, and calm vibes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="rounded-full text-lg px-8 bg-primary hover:bg-primary">
                <Link href="/menu">
                  check menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full text-lg px-8 border-2 border-primary bg-background hover:bg-primary"
              >
                <Link href="/about">our story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Home Image */}
      <section className="px-6 lg:px-8 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="aspect-[16/9] bg-primary/10 rounded-2xl overflow-hidden shadow-xl border-2 border-primary">
            <img
              src="/matcharina.jpg"
              alt="Cozy cafe interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 lg:px-8 py-20 bg-background relative overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-12 grid grid-cols-24 gap-0 opacity">
          {[...Array(24)].map((_, i) => (
            <div key={i} className={i % 2 === 0 ? "bg-primary" : "bg-background"} />
          ))}
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16 text-primary">
            why you'll love it here
          </h2>
          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            <div className="text-center bg-background rounded-2xl p-8 shadow-lg border-2 border-primary">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-primary">premium drinks</h3>
              <p className="text-foreground/80 leading-relaxed">
                from quality matcha and bold coffee to refreshing fruit blends, each drink is rich in flavor, smooth in texture, and made to elevate every sip.
              </p>
            </div>
            <div className="text-center bg-background rounded-2xl p-8 shadow-lg border-2 border-primary">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-primary">cozy vibes</h3>
              <p className="text-foreground/80 leading-relaxed">
                the perfect spot to study, catch up with friends, or just vibe. good music, better energy
              </p>
            </div>
            <div className="text-center bg-background rounded-2xl p-8 shadow-lg border-2 border-primary">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-primary">locally sourced</h3>
              <p className="text-foreground/80 leading-relaxed">
                fresh ingredients from local suppliers. supporting our community, one cup at a time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA*/}
      <section className="px-6 lg:px-8 py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-primary/10 rounded-2xl p-8 border-2 border-primary">
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-balance mb-6 text-primary">
              come hang with us
            </h2>
            <p className="text-xl text-foreground mb-4">open daily 9am - 9pm</p>
            <p className="text-foreground/80 mb-8">123 Chill Street, Matcha District</p>
          </div>
        </div>
      </section>
    </main>
  )
}
