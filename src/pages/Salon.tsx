import { useState } from "react";
import { useGame } from "../context/GameContext";
import { services } from "../data/services";
import { customers } from "../data/customers";

function Salon() {
  const { coins, setCoins, xp, setXp, level, setLevel } = useGame();
  const [customerIndex, setCustomerIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);

  const customer = customers[customerIndex];

  const handleServiceSelect = (service: (typeof services)[number]) => {
    if (service.name === customer.request) {
      const newXp = xp + 10;

      setCoins((currentCoins) => currentCoins + service.price);

      if (newXp >= 100) {
        setXp(newXp - 100);
        setLevel((currentLevel) => currentLevel + 1);
      } else {
        setXp(newXp);
      }

      setMessage("✨ Perfect! The customer is happy!");
      setIsCorrect(true);
    } else {
      setMessage("🥺 Oops! That's not what the customer wanted.");
      setIsCorrect(false);
    }
  };

  const handleNextCustomer = () => {
    setCustomerIndex((currentIndex) => (currentIndex + 1) % customers.length);
    setMessage("");
    setIsCorrect(false);
  };

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-pink-400">
              Welcome to
            </p>

            <h1 className="text-4xl font-bold text-pink-600">
              💄 GLOWY Salon
            </h1>
          </div>

          <div className="rounded-full bg-white px-5 py-3 font-semibold text-pink-600 shadow-sm">
            🪙 {coins}
          </div>
        </div>

        <div className="mb-6 rounded-2xl bg-pink-100 p-4">
          <div className="flex justify-between text-sm font-semibold text-pink-700">
            <span>⭐ Level {level}</span>
            <span>{xp}/100 XP</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-pink-400"
              style={{ width: `${xp}%` }}
            />
          </div>
        </div>

        <div className="mb-8 rounded-3xl bg-white p-8 text-center shadow-sm">
          <div className="text-6xl">
            {customer.icon}
          </div>

          <h2 className="mt-4 text-2xl font-bold text-pink-600">
            {customer.name}
          </h2>

          <p className="mt-2 text-pink-900/60">
            "I'd like a {customer.request.toLowerCase()} please! ♡"
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold text-pink-600">
            What service would you like to provide?
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">

            {services.map((service) => (
              <button
                key={service.name}
                onClick={() => handleServiceSelect(service)}
                className="rounded-2xl border border-pink-100 bg-pink-50 p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="text-4xl">
                  {service.icon}
                </div>

                <h3 className="mt-3 font-bold text-pink-700">
                  {service.name}
                </h3>

                <p className="mt-2 text-sm text-pink-900/60">
                  +{service.price} coins
                </p>
              </button>
            ))}

          </div>

          {message && (
            <p
              className={`mt-6 text-center font-semibold ${
                isCorrect ? "text-pink-600" : "text-rose-500"
              }`}
            >
              {message}
            </p>
          )}

          {isCorrect && (
            <button
              onClick={handleNextCustomer}
              className="mt-6 rounded-full bg-pink-400 px-6 py-3 font-semibold text-white hover:bg-pink-500"
            >
              Next Customer →
            </button>
          )}
        </div>

      </div>
    </main>
  );
}

export default Salon;