import { useState } from "react";
import ProductModal from "../components/ProductModal";


export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 px-6 md:px-20 py-16">

      <div className="max-w-6xl mx-auto mb-12">
        <h1 className="text-3xl font-bold text-slate-800">
          Photo Prints
        </h1>
        <p className="text-slate-500 mt-2">
          Choose your print size and customize.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

        <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">

          <img
  src="https://picsum.photos/600/400"
  alt="4R"
  className="w-full h-52 object-cover"
/>

          <div className="p-6">
            <h2 className="text-xl font-semibold">
              Photo Print — 4R
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              10×15cm (Ratio 3:2)
            </p>

            <p className="text-lg font-bold text-indigo-600 mt-4">
              ₹49
            </p>

            <button
              onClick={() => setOpen(true)}
              className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl"
            >
              Customize
            </button>
          </div>
        </div>

      </div>

      {open && <ProductModal close={() => setOpen(false)} />}
    </div>
  );
}