import { Trash2, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();
  const item = localStorage.getItem("cartItem");

  const removeItem = () => {
    localStorage.removeItem("cartItem");
    navigate(0);
  };

  const checkout = () => {
    alert("Checkout successful (Demo)");
    localStorage.removeItem("cartItem");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-6">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow">

        <h1 className="text-2xl font-bold mb-6">
          Your Cart
        </h1>

        {item ? (
          <div className="flex flex-col items-center gap-6">

            <img
              src={item}
              alt="Preview"
              className="w-80 rounded-xl border shadow"
            />

            <div className="flex gap-4">

              <button
                onClick={removeItem}
                className="flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-xl hover:bg-red-700 transition"
              >
                <Trash2 size={18} />
                Remove
              </button>

              <button
                onClick={checkout}
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-xl hover:bg-green-700 transition"
              >
                <CreditCard size={18} />
                Checkout
              </button>

            </div>
          </div>
        ) : (
          <p className="text-slate-500">
            Your cart is empty.
          </p>
        )}

      </div>
    </div>
  );
}
