import { useGame } from "../context/GameContext";

function Profile() {
  const {
    coins,
    xp,
    level,
    inventory,
  } = useGame();

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="mx-auto max-w-2xl">

        <div className="rounded-3xl bg-white p-10 text-center shadow-sm">

          <div className="text-7xl">
            👩🏻‍🎀
          </div>

          <h1 className="mt-4 text-3xl font-bold text-pink-600">
            Glo's Beauty Salon
          </h1>

          <p className="mt-2 text-pink-900/60">
            ⭐ Level {level}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">

            <div className="rounded-2xl bg-pink-50 p-5">
              <p className="text-2xl font-bold text-pink-600">
                🪙 {coins}
              </p>

              <p className="text-sm">
                Coins
              </p>
            </div>

            <div className="rounded-2xl bg-pink-50 p-5">
              <p className="text-2xl font-bold text-pink-600">
                ⭐ {xp}
              </p>

              <p className="text-sm">
                XP
              </p>
            </div>

            <div className="rounded-2xl bg-pink-50 p-5">
              <p className="text-2xl font-bold text-pink-600">
                🎒 {inventory.length}
              </p>

              <p className="text-sm">
                Items
              </p>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}

export default Profile;