import { Link, NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/salon", label: "Salon" },
  { to: "/shop", label: "Shop" },
  { to: "/customize", label: "Customize" },
  { to: "/profile", label: "Profile" },
];

function Navbar() {
  return (
    <nav className="border-b border-pink-100 bg-white/80 px-4 py-4 shadow-sm backdrop-blur-sm sm:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-black tracking-tight text-pink-500">
          🎀 GLOWY
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-pink-500 text-white shadow-sm"
                    : "text-pink-700 hover:bg-pink-50"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;