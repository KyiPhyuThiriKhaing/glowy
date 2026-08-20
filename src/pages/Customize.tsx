import { items } from "../data/items";
import { useGame } from "../context/GameContext";

function Customize() {
  const { inventory } = useGame();

  const ownedItems = items.filter((item) =>
    inventory.includes(item.id)
  );

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="mx-auto max-w-5xl">

        <h1 className="mb-8 text-4xl font-bold text-pink-600">
          🎀 Customize Your Salon
        </h1>

        <div className="mb-8 min-h-96 rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-pink-600">
            My Salon
          </h2>

          <div className="flex flex-wrap gap-6 text-5xl">
            {ownedItems.map((item) => (
              <span key={item.id}>
                {item.icon}
              </span>
            ))}
          </div>
        </div>

        <h2 className="mb-4 text-2xl font-bold text-pink-600">
          My Items
        </h2>

        <div className="flex gap-4">
          {ownedItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white p-5 text-center"
            >
              <div className="text-4xl">
                {item.icon}
              </div>

              <p className="mt-2 text-sm">
                {item.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}

export default Customize;