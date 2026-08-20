import { items } from "../data/items";
import { useGame } from "../context/GameContext";

function Shop() {
  const { coins, setCoins, inventory, setInventory } = useGame();

  const handleBuy = (item: (typeof items)[number]) => {
    if (coins < item.price || inventory.includes(item.id)) {
      return;
    }

    setCoins((currentCoins) => currentCoins - item.price);
    setInventory((currentInventory) => [...currentInventory, item.id]);
  };

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-bold text-pink-600">
            🛍️ GLOWY Shop
          </h1>

          <div className="rounded-full bg-white px-5 py-3 font-bold text-pink-600">
            🪙 {coins}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {items.map((item) => {
            const isOwned = inventory.includes(item.id);

            return (
              <div
                key={item.id}
                className="rounded-3xl bg-white p-6 text-center shadow-sm"
              >
                <div className="text-6xl">
                  {item.icon}
                </div>

                <h2 className="mt-4 font-bold text-pink-700">
                  {item.name}
                </h2>

                <p className="my-3 text-pink-900/60">
                  🪙 {item.price}
                </p>

                <button
                  disabled={coins < item.price || isOwned}
                  onClick={() => handleBuy(item)}
                  className="rounded-full bg-pink-400 px-6 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isOwned ? "Owned" : "Buy"}
                </button>
              </div>
            );
          })}

        </div>

      </div>
    </main>
  );
}

export default Shop;