import { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import {
  Upload,
  Type,
  ShoppingCart,
  Trash2,
  Bold,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Editor() {
  const canvasRef = useRef(null);
  const fabricRef = useRef(null);
  const navigate = useNavigate();

  const [textColor, setTextColor] = useState("#111111");
  const [fontSize, setFontSize] = useState(40);
  const [isBold, setIsBold] = useState(false);

  /* =============================
     INITIALIZE CANVAS
  ============================== */
  useEffect(() => {
    if (fabricRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 1000,
      height: 700,
      backgroundColor: "#ffffff",
      preserveObjectStacking: true,
    });

    fabricRef.current = canvas;

    // WATERMARK
    const watermark = new fabric.Text("PREVIEW", {
      fontSize: 110,
      fill: "rgba(0,0,0,0.05)",
      selectable: false,
      evented: false,
      originX: "center",
      originY: "center",
      left: canvas.width / 2,
      top: canvas.height / 2,
    });

    canvas.add(watermark);
    canvas.bringObjectToFront(watermark);

    /* Sync controls when selecting text */
    const updateControls = () => {
      const active = canvas.getActiveObject();
      if (active && active.type === "i-text") {
        setTextColor(active.fill || "#111111");
        setFontSize(active.fontSize || 40);
        setIsBold(active.fontWeight === "bold");
      }
    };

    canvas.on("selection:created", updateControls);
    canvas.on("selection:updated", updateControls);

    return () => {
      canvas.dispose();
      fabricRef.current = null;
    };
  }, []);

  /* =============================
     IMAGE UPLOAD (Fabric v6 async)
  ============================== */
  const uploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const canvas = fabricRef.current;
    const reader = new FileReader();

    reader.onload = async () => {
      const img = await fabric.Image.fromURL(reader.result);

      // Remove old image
      canvas.getObjects().forEach((obj) => {
        if (obj.type === "image") canvas.remove(obj);
      });

      const scale = Math.max(
        canvas.width / img.width,
        canvas.height / img.height
      );

      img.scale(scale);

      img.set({
        left: (canvas.width - img.width * scale) / 2,
        top: (canvas.height - img.height * scale) / 2,
      });

      canvas.add(img);
      canvas.sendObjectToBack(img);
      canvas.renderAll();
    };

    reader.readAsDataURL(file);
  };

  /* =============================
     ADD TEXT
  ============================== */
  // const addText = () => {
  //   const canvas = fabricRef.current;

  //   const text = new fabric.IText("Your Text", {
  //     left: 300,
  //     top: 300,
  //     fill: textColor,
  //     fontSize: fontSize,
  //     fontWeight: isBold ? "bold" : "normal",
  //   });

  //   canvas.add(text);
  //   canvas.setActiveObject(text);
  // };

  /* =============================
     DELETE SELECTED
  ============================== */
  const deleteSelected = () => {
    const canvas = fabricRef.current;
    const active = canvas.getActiveObject();
    if (active) {
      canvas.remove(active);
      canvas.renderAll();
    }
  };

  /* =============================
     ADD TO CART
  ============================== */
  const addToCart = () => {
    const canvas = fabricRef.current;
    const preview = canvas.toDataURL({ format: "png" });

    localStorage.setItem("cartItem", preview);
    toast.success("Added to cart!");
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Advanced Editor
        </h1>

        {/* Upload */}
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl py-8 cursor-pointer hover:bg-slate-100 transition">
          <Upload size={28} />
          <p className="mt-2 text-sm text-slate-600">
            Click to Upload Image
          </p>
          <input type="file" hidden accept="image/*" onChange={uploadImage} />
        </label>

        {/* Canvas */}
        <div className="mt-8 flex justify-center">
          <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden">
            <canvas
              ref={canvasRef}
              className="w-full h-[500px] md:h-[700px]"
            />
          </div>
        </div>

        {/* TEXT CONTROLS */}
        <div className="mt-8 grid md:grid-cols-4 gap-4">

          {/* Color */}
          <div>
            <label className="text-sm font-medium">Text Color</label>
            <input
              type="color"
              value={textColor}
              onChange={(e) => {
                const color = e.target.value;
                setTextColor(color);

                const canvas = fabricRef.current;
                const active = canvas.getActiveObject();

                if (active && active.type === "i-text") {
                  active.set("fill", color);
                  canvas.renderAll();
                }
              }}
              className="w-full h-10"
            />
          </div>

          {/* Font Size */}
          <div>
            <label className="text-sm font-medium">Font Size</label>
            <input
              type="range"
              min="20"
              max="120"
              value={fontSize}
              onChange={(e) => {
                const size = parseInt(e.target.value);
                setFontSize(size);

                const canvas = fabricRef.current;
                const active = canvas.getActiveObject();

                if (active && active.type === "i-text") {
                  active.set("fontSize", size);
                  canvas.renderAll();
                }
              }}
              className="w-full"
            />
          </div>

          {/* Bold */}
          <button
            onClick={() => {
              const canvas = fabricRef.current;
              const active = canvas.getActiveObject();
              const newBold = !isBold;

              setIsBold(newBold);

              if (active && active.type === "i-text") {
                active.set("fontWeight", newBold ? "bold" : "normal");
                canvas.renderAll();
              }
            }}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl ${
              isBold ? "bg-indigo-600 text-white" : "bg-white border"
            }`}
          >
            <Bold size={18} />
            Bold
          </button>

          {/* Delete */}
          <button
            onClick={deleteSelected}
            className="flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-3 rounded-xl"
          >
            <Trash2 size={18} />
            Delete Selected
          </button>
        </div>

        {/* ACTION */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={addToCart}
            className="flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-xl hover:bg-green-700 transition"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}