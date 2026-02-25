import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <div className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          PhotoPrint
        </Link>

        <Link
          to="/cart"
          className="flex items-center gap-2 text-slate-700 hover:text-indigo-600"
        >
          <ShoppingCart size={20} />
          Cart
        </Link>
      </div>
    </div>
  );
}