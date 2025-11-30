import { cards } from "@/app/lib/data/cards";

export default function InfoCards() {
  return (
    <section className="mb-12 w-full px-6 md:px-12">
      <h2 className="text-3xl font-bold mb-6">We The Best</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex sm:flex-col">
        {cards.map((card) => (
          <div key={card.id}>
            <div className="relative h-full overflow-hidden rounded-md bg-gradient-to-br from-cyan-500 to-cyan-900 p-6 flex flex-col justify-center items-center text-center">
              <h3 className="text-xl font-bold mb-4 text-white font-[ScienceGothic]">
                {card.title}
              </h3>
              <p className="text-sm transition-opacity text-background">
                {card.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
