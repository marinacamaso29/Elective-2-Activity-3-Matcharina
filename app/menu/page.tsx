const menuCategories = [
  {
    title: "matcha drinks",
    emoji: "🍵",
    items: [
      {
        name: "classic matcha latte",
        description: "smooth & creamy, hot or iced",
        price: "₱140",
        image: "/matcha latte.jpg",
      },
      {
        name: "strawberry matcha",
        description: "sweet strawberry meets earthy matcha",
        price: "₱195",
        image: "/strawberry matcha.jpg",
      },
      {
        name: "dirty matcha",
        description: "bold fusion of earthy matcha and rich espresso",
        price: "₱150",
        image: "/dirty matcha.jpg",
      },
      {
        name: "matcha frappe",
        description: "creamy blend of matcha and milk, perfectly chilled.",
        price: "₱195",
        image: "/matcha frappe.jpg",
      },
    ],
  },
  {
    title: "coffee classics",
    emoji: "☕",
    items: [
      {
        name: "americano",
        description: "smooth espresso diluted with water for a bold taste",
        price: "₱100",
        image: "/americano.jpg",
      },
      {
        name: "cappuccino",
        description: "rich espresso topped with velvety milk foam",
        price: "₱130",
        image: "/cappuccino.jpg",
      },
      {
        name: "salted caramel",
        description: "sweet blend of caramel and espresso",
        price: "₱150",
        image: "/salted caramel.jpg",
      },
      {
        name: " cafe mocha",
        description: "cozy mix of chocolate and espresso",
        price: "₱160",
        image: "/cafe mocha.jpg",
      },
    ],
  },
  {
    title: "refreshers",
    emoji: "🥤",
    items: [
      {
        name: "strawberry lemonade",
        description: "fresh strawberries with tangy lemon",
        price: "₱135",
        image: "/strawberry lemonade.jpg",
      },
      {
        name: "mango smoothie",
        description: "tropical mango blended with ice",
        price: "₱120",
        image: "/mango smoothie.jpg",
      },
      {
        name: "cucumber mint cooler",
        description: "refreshing cucumber with fresh mint",
        price: "₱700",
        image: "/cucumber mint cooler.jpg",
      },
      {
        name: "lemon iced tea",
        description: "cool and citrusy drink",
        price: "₱80",
        image: "/lemon iced tea.jpg",
      },
    ],
  },
  {
    title: "snacks & treats",
    emoji: "🥐",
    items: [
      {
        name: "plain croissant",
        description: "buttery layers with a golden crisp",
        price: "₱120",
        image: "/croissant.jpg",
      },
      {
        name: "matcha croissant",
        description: "flaky pastry with matcha cream",
        price: "₱130",
        image: "/croissant matcha.jpg",
      },
      {
        name: "red velvet cookie",
        description: "rich cocoa cookie with white chocolate chunks",
        price: "₱100",
        image: "/red velvet.jpg",
      },
      {
        name: "matcha cookie",
        description: "soft-baked with white chocolate chips",
        price: "₱100",
        image: "/matcha cookie.jpg",
      },
    ],
  },
]

export default function MenuPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-20 left-0 w-24 h-24 grid grid-cols-6 gap-0 opacity">
        {[...Array(36)].map((_, i) => (
          <div key={i} className={(Math.floor(i / 6) + (i % 6)) % 2 === 0 ? "bg-primary" : "bg-transparent"} />
        ))}
      </div>
      <div className="absolute top-40 right-0 w-24 h-24 grid grid-cols-6 gap-0 opacity">
        {[...Array(36)].map((_, i) => (
          <div key={i} className={(Math.floor(i / 6) + (i % 6)) % 2 === 0 ? "bg-primary" : "bg-transparent"} />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-tight mb-6 text-primary">our menu</h1>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            all the good stuff you need for your perfect day
          </p>
        </div>

        {/* Menu Categories */}
        <div className="space-y-16">
          {menuCategories.map((category) => (
            <div
              key={category.title}
              className="bg-background rounded-2xl p-8 md:p-12 shadow-lg border-2 border-primary"
            >
              <div className="flex items-center gap-3 mb-8">
                <span className="text-4xl">{category.emoji}</span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">{category.title}</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex gap-4 p-4 rounded-2xl border-2 border-primary/10 hover:border-primary/30 transition-colors bg-card"
                  >
                    <div className="w-[100px] h-[100px] flex-shrink-0 rounded-2xl overflow-hidden bg-primary">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-serif text-lg font-semibold text-foreground">{item.name}</h3>
                        <div className="font-serif text-lg font-bold whitespace-nowrap text-primary">{item.price}</div>
                      </div>
                      <p className="text-sm text-foreground/70">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-20 pt-12 text-center">
          <p className="text-foreground/60">all matcha and coffee drinks can be hot or iced</p>
        </div>
      </div>
    </main>
  )
}
