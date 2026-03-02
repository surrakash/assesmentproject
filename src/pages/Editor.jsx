import { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import {
  Upload,
  ShoppingCart,
  Trash2,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Undo2,
  Redo2,
  Type,
  Settings2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Editor() {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const fabricRef = useRef(null);
  const dropdownRef = useRef(null);
  const historyRef = useRef([]);
  const redoRef = useRef([]);
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [textColor, setTextColor] = useState("#000000");
  const [fontSize, setFontSize] = useState(40);

  /* =============================
     CLOSE DROPDOWN OUTSIDE CLICK
  ============================== */
  useEffect(() => {
    const handleClick = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () =>
      document.removeEventListener("mousedown", handleClick);
  }, []);

  /* =============================
     INIT CANVAS + WATERMARK
  ============================== */
  useEffect(() => {
    if (fabricRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      backgroundColor: "#ffffff",
      preserveObjectStacking: true,
    });

    fabricRef.current = canvas;

    const resizeCanvas = () => {
      const width = wrapperRef.current.offsetWidth;
      const height = width * (2 / 3); // 3:2 ratio
      canvas.setDimensions({ width, height });

      if (watermarkRef.current) {
        watermarkRef.current.set({
          left: canvas.getWidth() / 2,
          top: canvas.getHeight() / 2,
        });
      }

      canvas.renderAll();
    };

    /* PREVIEW WATERMARK */
    const watermarkRef = { current: null };

    const watermark = new fabric.Text("PREVIEW", {
      fontSize: 90,
      fill: "rgba(0,0,0,0.05)",
      selectable: false,
      evented: false,
      originX: "center",
      originY: "center",
    });

    watermarkRef.current = watermark;
    canvas.add(watermark);

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    /* History */
    const saveHistory = () => {
      historyRef.current.push(canvas.toJSON());
      redoRef.current = [];
    };

    canvas.on("object:added", saveHistory);
    canvas.on("object:modified", saveHistory);
    canvas.on("object:removed", saveHistory);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      canvas.dispose();
      fabricRef.current = null;
    };
  }, []);

  /* =============================
     IMAGE UPLOAD
  ============================== */
  const uploadImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const canvas = fabricRef.current;
    const reader = new FileReader();

    reader.onload = async () => {
      const img = await fabric.Image.fromURL(reader.result);

      canvas.getObjects("image").forEach((o) =>
        canvas.remove(o)
      );

      const scale = Math.max(
        canvas.getWidth() / img.width,
        canvas.getHeight() / img.height
      );

      img.scale(scale);
      img.set({
        left:
          (canvas.getWidth() -
            img.width * scale) /
          2,
        top:
          (canvas.getHeight() -
            img.height * scale) /
          2,
      });

      canvas.add(img);
      canvas.sendObjectToBack(img);
      canvas.renderAll();
      setMenuOpen(false);
    };

    reader.readAsDataURL(file);
  };

  /* =============================
     TEXT
  ============================== */
  const addText = () => {
    const canvas = fabricRef.current;
    const text = new fabric.IText("Your Text", {
      left: 120,
      top: 120,
      fontSize,
      fill: textColor,
    });
    canvas.add(text);
    canvas.setActiveObject(text);
  };

  useEffect(() => {
    const canvas = fabricRef.current;
    const active = canvas?.getActiveObject();
    if (active?.type === "i-text") {
      active.set({ fill: textColor, fontSize });
      canvas.renderAll();
    }
  }, [textColor, fontSize]);

  /* =============================
     TOOLS
  ============================== */
  const rotate = (angle) => {
    const obj = fabricRef.current.getActiveObject();
    if (!obj) return;
    obj.rotate(obj.angle + angle);
    fabricRef.current.renderAll();
  };

  const zoom = (factor) => {
    const canvas = fabricRef.current;
    canvas.setZoom(canvas.getZoom() * factor);
  };

  const undo = () => {
    if (historyRef.current.length < 2) return;
    const canvas = fabricRef.current;
    historyRef.current.pop();
    const prev =
      historyRef.current[
        historyRef.current.length - 1
      ];
    canvas.loadFromJSON(prev, () =>
      canvas.renderAll()
    );
  };

  const redo = () => {
    if (!redoRef.current.length) return;
    const canvas = fabricRef.current;
    const json = redoRef.current.pop();
    historyRef.current.push(json);
    canvas.loadFromJSON(json, () =>
      canvas.renderAll()
    );
  };

  const addToCart = () => {
    const preview =
      fabricRef.current.toDataURL({ format: "png" });
    localStorage.setItem("cartItem", preview);
    toast.success("Added to cart");
    navigate("/cart");
    setMenuOpen(false);
  };

  return (
  <div className="min-h-screen bg-linear-to-br from-indigo-50 to-white flex flex-col">

    {/* WRAPPER */}
    <div
      ref={wrapperRef}
      className="flex-1 flex justify-center items-start pt-16 pb-24 px-6 relative"
    >
      <div className="w-full max-w-6xl flex justify-center relative">

        {/* DROPDOWN */}
        <div
          className="absolute top-0 right-0 z-50"
          ref={dropdownRef}
        >
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition"
          >
            <Settings2 size={20} />
          </button>

          {menuOpen && (
            <div className="mt-3 w-48 bg-white rounded-2xl shadow-xl p-3 space-y-3 relative z-50">
              <label className="flex items-center gap-2 hover:bg-indigo-50 px-3 py-2 rounded-lg cursor-pointer">
                <Upload size={16} />
                Upload
                <input hidden type="file" accept="image/*" onChange={uploadImage} />
              </label>

              <button
                onClick={addToCart}
                className="flex items-center gap-2 w-full hover:bg-indigo-50 px-3 py-2 rounded-lg"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </button>

              <button
                onClick={() => {
                  fabricRef.current.remove(
                    fabricRef.current.getActiveObject()
                  );
                  fabricRef.current.renderAll();
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 w-full hover:bg-indigo-50 px-3 py-2 rounded-lg"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          )}
        </div>

        {/* CANVAS */}
        <canvas
          ref={canvasRef}
          className="rounded-3xl shadow-2xl relative z-0"
        />

      </div>
    </div>

    {/* TOOLBAR (UNCHANGED STYLE) */}
    <div className="bg-indigo-600 h-32 flex items-center overflow-x-auto px-8 space-x-10">

      <button onClick={addText} className="text-white flex flex-col items-center">
        <Type size={26} />
        <span className="text-xs mt-1">Text</span>
      </button>

      <input
        type="color"
        value={textColor}
        onChange={(e) => setTextColor(e.target.value)}
        className="w-10 h-10 rounded-full"
      />

      <div className="flex flex-col items-center text-white">
        <span className="text-xs">Size</span>
        <input
          type="range"
          min="20"
          max="120"
          value={fontSize}
          onChange={(e) => setFontSize(parseInt(e.target.value))}
        />
      </div>

      <button onClick={() => zoom(1.1)} className="text-white">
        <ZoomIn size={26} />
      </button>

      <button onClick={() => zoom(0.9)} className="text-white">
        <ZoomOut size={26} />
      </button>

      <button onClick={() => rotate(-15)} className="text-white">
        <RotateCcw size={26} />
      </button>

      <button onClick={() => rotate(15)} className="text-white">
        <RotateCw size={26} />
      </button>

      <button onClick={undo} className="text-white">
        <Undo2 size={26} />
      </button>

      <button onClick={redo} className="text-white">
        <Redo2 size={26} />
      </button>

    </div>
  </div>
);
}