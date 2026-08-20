import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 via-pink-50 to-white p-8">
      <div className="mx-auto max-w-5xl rounded-[32px] bg-white p-8 shadow-[0_20px_60px_rgba(244,114,182,0.12)] ring-1 ring-pink-100 sm:p-12">
        <div className="text-center">
          <div className="text-7xl drop-shadow-sm">✨</div>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-pink-400">
            Welcome to
          </p>
          <h1 className="mt-2 text-5xl font-black tracking-tight text-pink-600 sm:text-6xl">
            GLOWY
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-pink-900/70">
            Create the prettiest salon experience, wow your customers, and grow your beauty empire one happy client at a time.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/salon"
              className="rounded-full bg-pink-400 px-7 py-3 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-pink-500"
            >
              Start Salon
            </Link>
            <Link
              to="/shop"
              className="rounded-full border border-pink-200 bg-pink-50 px-7 py-3 font-semibold text-pink-600 transition hover:-translate-y-0.5 hover:bg-pink-100"
            >
              Visit Shop
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-3xl bg-pink-50 p-6 text-center ring-1 ring-pink-100">
            <div className="text-4xl">💇‍♀️</div>
            <h2 className="mt-4 text-xl font-bold text-pink-700">Salon</h2>
            <p className="mt-2 text-sm text-pink-900/70">Match each customer request perfectly.</p>
          </div>

          <div className="rounded-3xl bg-pink-50 p-6 text-center ring-1 ring-pink-100">
            <div className="text-4xl">🛍️</div>
            <h2 className="mt-4 text-xl font-bold text-pink-700">Shop</h2>
            <p className="mt-2 text-sm text-pink-900/70">Buy décor and decorate your salon.</p>
          </div>

          <div className="rounded-3xl bg-pink-50 p-6 text-center ring-1 ring-pink-100">
            <div className="text-4xl">⭐</div>
            <h2 className="mt-4 text-xl font-bold text-pink-700">Level Up</h2>
            <p className="mt-2 text-sm text-pink-900/70">Earn XP, grow your level, and thrive.</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;