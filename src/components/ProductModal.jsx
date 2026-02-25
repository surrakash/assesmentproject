import { useNavigate } from "react-router-dom";

export default function ProductModal({ close }) {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative">

        <button
          onClick={close}
          className="absolute top-4 right-4 text-slate-400"
        >
          ✕
        </button>

        <img
  src="https://picsum.photos/600/400"
  alt="4R"
  className="w-full h-52 object-cover"
/>

        <h2 className="text-xl font-semibold mb-2">
          Photo Print — 4R
        </h2>

        <p className="text-slate-500 mb-4">
          10×15cm (Ratio 3:2). Premium glossy print.
        </p>

        <p className="text-lg font-bold text-indigo-600 mb-6">
          ₹49
        </p>

        <button
          onClick={() => navigate("/editor")}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl"
        >
          Customize Now
        </button>
      </div>
    </div>
  );
}