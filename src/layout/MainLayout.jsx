import { Link, Outlet, useLocation } from "react-router-dom";
import { Home, Image, ShoppingCart } from "lucide-react";

export default function MainLayout() {
  const location = useLocation();

  const nav = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/editor", icon: Image, label: "Editor" },
    { path: "/cart", icon: ShoppingCart, label: "Cart" },
  ];

  return (

    
    <div className="min-h-screen bg-slate-50 flex flex-col">

      {/* Desktop Navbar */}
      <header className="flex justify-between items-center px-6 md:px-12 py-4 bg-white border-b shadow-sm sticky top-0 z-40">
  <h1 className="text-2xl font-bold text-indigo-600">
    PrintStudio
  </h1>

  <nav className="flex items-center gap-6 text-slate-600">
    <Link to="/" className="hover:text-indigo-600 transition">
      Home
    </Link>
    <Link to="/editor" className="hover:text-indigo-600 transition">
      Editor
    </Link>
    <Link to="/cart" className="hover:text-indigo-600 transition">
      Cart
    </Link>
  </nav>
</header>

      {/* Content */}
      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3 shadow z-50">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center text-xs ${
                active
                  ? "text-indigo-600"
                  : "text-slate-500"
              }`}
            >
              <Icon size={22} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}