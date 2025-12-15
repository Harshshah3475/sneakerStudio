"use client";

import React from "react";
import { useCustomizerStore, PartName } from "@/store/useCustomizerStore";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Undo2 } from "lucide-react";

const COLORS = [
  "#ffffff",
  "#eeeeee",
  "#d1d5db",
  "#9ca3af",
  "#4b5563",
  "#1f2937",
  "#000000",
  "#fecaca",
  "#f87171",
  "#ef4444",
  "#b91c1c",
  "#fed7aa",
  "#fb923c",
  "#f97316",
  "#c2410c",
  "#fef08a",
  "#facc15",
  "#eab308",
  "#a16207",
  "#bbf7d0",
  "#4ade80",
  "#22c55e",
  "#15803d",
  "#bfdbfe",
  "#60a5fa",
  "#3b82f6",
  "#1e40af",
  "#e9d5ff",
  "#c084fc",
  "#a855f7",
  "#7e22ce",
  "#fbcfe8",
  "#f472b6",
  "#ec4899",
  "#be185d",
];

const PARTS: { id: PartName; label: string }[] = [
  { id: "upper", label: "Upper Body" },
  { id: "sole", label: "Sole" },
  { id: "tongue", label: "Tongue" },
  { id: "laces", label: "Laces" },
  { id: "swoosh", label: "Logo" },
];

import { toPng } from "html-to-image";
import { Download } from "lucide-react";

export const Configurator = () => {
  const {
    config,
    setConfig,
    selectedPart,
    setPart,
    resetConfig,
    customText,
    setCustomText,
    customTags,
    setCustomTags,
  } = useCustomizerStore();

  const handleDownload = async () => {
    const node = document.getElementById("sneaker-visualizer-container");
    if (!node) return;

    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        backgroundColor: "transparent",
      });
      const link = document.createElement("a");
      link.download = "my-custom-sneaker.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to download image", err);
    }
  };

  // Helper to determine brightness (0-255)
  const getBrightness = (hex: string) => {
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000;
  };

  const getValidationWarnings = () => {
    const warnings: string[] = [];
    const upperBright = getBrightness(config.upper);
    const swooshBright = getBrightness(config.swoosh);
    const lacesBright = getBrightness(config.laces);

    // 1. Check Swoosh visibility
    if (Math.abs(upperBright - swooshBright) < 30) {
      warnings.push("Logo color is too similar to the body.");
    }

    // 2. Check Laces visibility
    if (Math.abs(upperBright - lacesBright) < 30) {
      warnings.push("Laces might blend in with the body.");
    }

    // 3. Check Text visibility
    // Visualizer logic: Text is white ONLY if upper is exactly #111111, otherwise black.
    if (customText) {
      const textIsWhite = config.upper === "#111111";
      if (!textIsWhite && upperBright < 60) {
        // If text is black (default) and upper is dark (but not black enough to trigger white)
        warnings.push("Text might be hard to read on this dark background.");
      }
      if (textIsWhite && upperBright > 200) {
        // Should not happen with current logic (#111111 is dark), but good to keep logic generic
        warnings.push("Text contrast is low.");
      }
    }

    return warnings;
  };

  const warnings = getValidationWarnings();

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-6 h-fit flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Customizer</h2>
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
            title="Download PNG"
          >
            <Download className="w-5 h-5 text-gray-500 group-hover:text-indigo-600 transition-colors" />
          </button>
          <button
            onClick={resetConfig}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
            title="Reset Design"
          >
            <Undo2 className="w-5 h-5 text-gray-500 group-hover:text-indigo-600 transition-colors" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        {/* Part Selection */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {PARTS.map((part) => (
            <button
              key={part.id}
              onClick={() => setPart(part.id)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                selectedPart === part.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 transform scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {part.label}
            </button>
          ))}
        </div>

        <div className="h-px bg-gray-100 w-full" />

        {/* Validation Warnings */}
        <AnimatePresence>
          {warnings.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-amber-50 border border-amber-200 rounded-lg p-3"
            >
              <div className="flex gap-2 items-start">
                <div className="mt-0.5 text-amber-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                  </svg>
                </div>
                <div className="text-xs text-amber-700">
                  <ul className="list-disc pl-4 space-y-1">
                    {warnings.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Custom Text */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Personalize (Optional)
          </h3>
          <label>Text</label>
          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="Add text to your sneaker..."
            maxLength={20}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-gray-900"
          />
          <label>Tags</label>
          <input
            type="text"
            value={customTags.join(", ")}
            onChange={(e) =>
              setCustomTags(e.target.value.split(",").map((t) => t.trimStart()))
            }
            placeholder="Tags (e.g. summer, red)"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-gray-900 mt-2"
          />
        </div>

        <div className="h-px bg-gray-100 w-full" />

        {/* Color Picker */}
        <div className="flex-1">
          <h3 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">
            Select Color for{" "}
            <span className="text-indigo-600 font-bold">
              {PARTS.find((p) => p.id === selectedPart)?.label}
            </span>
          </h3>

          <ScrollArea className="h-[300px] w-full rounded-xl pr-4">
            <div className="grid grid-cols-5 gap-3 pb-4">
              {COLORS.map((color) => (
                <motion.button
                  key={color}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => selectedPart && setConfig(selectedPart, color)}
                  className={`w-10 h-10 rounded-full cursor-pointer shadow-sm border-2 transition-all flex items-center justify-center ${
                    selectedPart && config[selectedPart] === color
                      ? "border-indigo-600 ring-2 ring-indigo-100 scale-110"
                      : "border-transparent hover:border-gray-200"
                  }`}
                  style={{ backgroundColor: color }}
                >
                  {selectedPart && config[selectedPart] === color && (
                    <Check
                      className={`w-4 h-4 ${
                        ["#ffffff", "#fef08a", "#d1d5db", "#eeeeee"].includes(
                          color
                        )
                          ? "text-gray-900"
                          : "text-white"
                      }`}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </ScrollArea>
        </div>

        <button
          onClick={handleDownload}
          className="w-full bg-black text-white py-3 rounded-xl font-bold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-2 mt-auto"
        >
          <Download size={18} />
          Save & Export
        </button>
      </div>
    </div>
  );
};
