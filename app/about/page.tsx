"use client"

import { Star } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-tight mb-6 text-primary">our story</h1>
          <p className="text-xl text-foreground/80 leading-relaxed">where what once was a dream, now pours into reality</p>
        </div>

        {/* Image */}
        <div className="aspect-[16/9] bg-primary/10 rounded-2xl overflow-hidden mb-16 shadow-xl border-2 border-primary">
          <img
            src="/about photo.jpg"
            alt="Making matcha magic"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="space-y-8 text-foreground/80 leading-relaxed">
            <p className="text-2xl font-serif text-primary font-semibold">
             It all began in 2026 — with a quiet dream and a loud heartbeat.
            </p>

           <p className="text-lg text-justify">
            Matcharina wasn’t built overnight; it started as a whisper of ambition, a simple wish to create something we could call our own — something that feels like home.
          </p>

          <p className="text-lg text-justify">
            We dreamed of more than just a café.
            We wanted to build a little sanctuary; a place where time slows down, where you could study without pressure, laugh endlessly with your friends over an iced coffee, or simply sit in the corner and let the music heal what the world has worn down.
          </p>

          <p className="text-lg text-justify">
            Matcharina grew slowly, like sunlight through leaves. With soft light, wooden tables, and plants that seem to listen, the space found its rhythm — calm, cozy, and alive. And with that... every cup we serve carries a piece of that dream.
          </p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-24 grid md:grid-cols-2 gap-8">
          <div className="bg-primary/10 rounded-2xl p-8 border-2 border-primary">
            <h2 className="font-serif text-2xl font-bold mb-4 text-primary">our vibe</h2>
            <p className="text-foreground/80 leading-relaxed">
              we're all about good energy, great drinks, and creating a space where everyone feels welcome. no
              pretentious coffee snobs here - just genuine people who love what they do.
            </p>
          </div>
          <div className="bg-primary/10 rounded-2xl p-8 border-2 border-primary">
            <h2 className="font-serif text-2xl font-bold mb-4 text-primary">quality ingredients</h2>
            <p className="text-foreground/80 leading-relaxed">
              we source the best ingredients from trusted suppliers. fresh, authentic, and made with care. every drink
              and treat is crafted to perfection.
            </p>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="mt-24 pt-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
            what our customers say
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "yna c.",
                rating: 5,
                review:
                  "best matcha latte in town! the vibe is so chill and perfect for studying. i come here almost every day now.",
                date: "2 days ago",
              },
              {
                name: "rids a.",
                rating: 5,
                review:
                  "the strawberry matcha is amazing! staff is super friendly and the aesthetic is on point. highly recommend!",
                date: "1 week ago",
              },
              {
                name: "niko n.",
                rating: 5,
                review:
                  "love this place! great coffee, cozy atmosphere, and the pastries are delicious. my new favorite spot.",
                date: "3 weeks ago",
              },
              {
                name: "aaron s.",
                rating: 4,
                review:
                  "really good drinks and nice ambiance. perfect place to hang out with friends or get some work done.",
                date: "1 month ago",
              },
            ].map((review) => (
              <div key={review.name} className="bg-primary/10 rounded-2xl p-6 border-2 border-primary">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < review.rating ? "fill-primary text-primary" : "text-primary"}`}
                    />
                  ))}
                </div>
                <p className="text-foreground/80 leading-relaxed mb-4">{review.review}</p>
                <div className="flex items-center justify-between">
                  <p className="font-serif font-semibold text-primary">{review.name}</p>
                  <p className="text-sm text-foreground">{review.date}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Add review CTA */}
          <div className="mt-12 text-center">
            <div className="bg-background rounded-2xl p-8 border-2 border-primary inline-block">
              <p className="text-foreground/80 mb-4">been here? we'd love to hear from you!</p>
              <p className="text-sm text-foreground">
                share your experience on social media and tag us @matchrina
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
