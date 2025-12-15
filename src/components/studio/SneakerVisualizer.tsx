"use client";

import React from "react";
import { motion } from "framer-motion";
import { useCustomizerStore, PartName } from "@/store/useCustomizerStore";

export const SneakerVisualizer = () => {
  const { config, setPart, selectedPart } = useCustomizerStore();

  const handlePartClick = (part: PartName) => {
    setPart(part);
  };

  // Helper to highlight active part
  const getStroke = (partId: PartName) => {
    // Use standard branding color for highlighting selection
    return selectedPart === partId ? "#6366f1" : "rgba(0,0,0,0.1)";
  };

  const getStrokeWidth = (partId: PartName) => {
    return selectedPart === partId ? 3 : 1;
  };

  // Fallback for parts not in the new SVG but in our store type
  // Our store has: 'sole' | 'upper' | 'laces' | 'swoosh' | 'tongue'
  // The new SVG has: vamp, tip, quarter, swoosh, foxing, heelTab, eyestay, tongue, laces, lining, midsole, outsole

  // MAPPING STRATEGY:
  // Store 'upper' -> SVG 'vamp', 'quarter', 'foxing', 'heelTab', 'eyestay', 'tip', 'lining' (simplified for now, or allow separate if we expand store)
  // Store 'sole' -> SVG 'midsole', 'outsole'
  // Store 'laces' -> SVG 'laces'
  // Store 'swoosh' -> SVG 'swoosh'
  // Store 'tongue' -> SVG 'tongue'

  // For better UX, we'll map the broad store categories to the multiple detailed SVG parts.
  // Clicking any sub-part selects the broad category.

  return (
    <div
      id="sneaker-visualizer-container"
      className="relative w-full aspect-square max-w-4xl mx-auto flex items-center justify-center p-4"
    >
      <motion.svg
        viewBox="0 0 600 350"
        className="w-full h-auto drop-shadow-2xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{ filter: "drop-shadow(0px 20px 30px rgba(0,0,0,0.15))" }}
      >
        <defs>
          <filter id="leather-texture" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              result="noise"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.1" />
            </feComponentTransfer>
            <feComposite operator="in" in2="SourceGraphic" />
          </filter>
          {/* Inner Shadow for depth */}
          <filter id="inner-shadow">
            <feOffset dx="0" dy="2" />
            <feGaussianBlur stdDeviation="3" result="offset-blur" />
            <feComposite
              operator="out"
              in="SourceGraphic"
              in2="offset-blur"
              result="inverse"
            />
            <feFlood floodColor="black" floodOpacity="0.2" result="color" />
            <feComposite
              operator="in"
              in="color"
              in2="inverse"
              result="shadow"
            />
            <feComposite operator="over" in="shadow" in2="SourceGraphic" />
          </filter>
        </defs>

        {/* 1. Tongue (Back layer) */}
        <motion.path
          id="tongue"
          d="M160,80 C180,60 230,70 250,90 L230,140 L160,130 Z"
          fill={config.tongue}
          stroke={getStroke("tongue")}
          strokeWidth={getStrokeWidth("tongue")}
          onClick={() => handlePartClick("tongue")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />

        {/* 2. Lining (Collar inside) - Map to Upper */}
        <motion.path
          id="lining"
          d="M160,80 C140,80 120,95 110,105 L150,110 Z"
          fill={config.upper} // Shared with upper
          stroke={getStroke("upper")}
          strokeWidth={getStrokeWidth("upper")}
          onClick={() => handlePartClick("upper")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />

        {/* 3. Vamp (Toe Box) - Map to Upper */}
        <motion.path
          id="vamp"
          d="M380,180 C440,180 490,200 520,230 L450,245 C430,220 400,210 380,210 Z"
          fill={config.upper}
          stroke={getStroke("upper")}
          strokeWidth={getStrokeWidth("upper")}
          onClick={() => handlePartClick("upper")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />
        {/* Vamp Perforations (Visual only) */}
        <g fill="rgba(0,0,0,0.2)" pointerEvents="none">
          <circle cx="420" cy="200" r="1.5" />
          <circle cx="430" cy="205" r="1.5" />
          <circle cx="440" cy="210" r="1.5" />
          <circle cx="415" cy="210" r="1.5" />
          <circle cx="425" cy="215" r="1.5" />
        </g>

        {/* 4. Quarter (Side Panel) - Map to Upper */}
        <motion.path
          id="quarter"
          d="M180,130 L280,130 L350,160 L350,250 L180,250 C160,200 160,160 180,130 Z"
          fill={config.upper} // Originally separate, simplifying to upper for now
          stroke={getStroke("upper")}
          strokeWidth={getStrokeWidth("upper")}
          onClick={() => handlePartClick("upper")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />

        {/* 5. Heel Overlay (Foxing) - Map to Upper */}
        <motion.path
          id="foxing"
          d="M50,110 C80,100 130,110 150,140 L150,250 L40,240 C30,200 30,140 50,110 Z"
          fill={config.upper}
          stroke={getStroke("upper")}
          strokeWidth={getStrokeWidth("upper")}
          onClick={() => handlePartClick("upper")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />

        {/* 6. Heel Tab - Map to Upper */}
        <motion.path
          id="heelTab"
          d="M45,115 C60,105 100,105 115,115 L110,140 L50,140 Z"
          fill={config.upper}
          stroke={getStroke("upper")}
          strokeWidth={getStrokeWidth("upper")}
          onClick={() => handlePartClick("upper")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />
        {/* Nike Text on Heel */}
        <text
          x="80"
          y="132"
          fontSize="14"
          fontWeight="bold"
          textAnchor="middle"
          fill={config.upper === "#111111" ? "#FFFFFF" : "#000000"} // Contrast logic
          transform="rotate(-5, 80, 132)"
          pointerEvents="none"
          style={{ fontFamily: "Arial, sans-serif" }}
        >
          NIKE
        </text>

        {/* 7. Eyestay - Map to Upper */}
        <motion.path
          id="eyestay"
          d="M170,130 L240,100 L350,160 L330,200 L250,150 L170,180 Z"
          fill={config.upper}
          stroke={getStroke("upper")}
          strokeWidth={getStrokeWidth("upper")}
          onClick={() => handlePartClick("upper")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />

        {/* 8. Tip (Mudguard) - Map to Upper */}
        <motion.path
          id="tip"
          d="M330,200 L350,160 L420,170 C460,180 530,210 540,250 L350,255 Z"
          fill={config.upper}
          stroke={getStroke("upper")}
          strokeWidth={getStrokeWidth("upper")}
          onClick={() => handlePartClick("upper")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />

        {/* 9. Swoosh */}
        <motion.path
          id="swoosh"
          d="M100,160 C100,160 250,240 380,180 L380,210 C250,280 80,190 60,160 L100,160 Z"
          fill={config.swoosh}
          stroke={getStroke("swoosh")}
          strokeWidth={getStrokeWidth("swoosh")}
          onClick={() => handlePartClick("swoosh")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />

        {/* 10. Laces */}
        <motion.path
          id="laces"
          d="M180,140 L240,115 L250,125 L190,150 Z M200,155 L260,130 L270,140 L210,165 Z M220,170 L280,145 L290,155 L230,180 Z M240,185 L300,160 L310,170 L250,195 Z"
          fill={config.laces}
          stroke={getStroke("laces")}
          strokeWidth={getStrokeWidth("laces")}
          onClick={() => handlePartClick("laces")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />

        {/* 11. Midsole - Map to Sole */}
        <motion.path
          id="midsole"
          d="M30,240 L550,250 C550,280 530,290 500,295 L60,290 C40,280 30,270 30,240 Z"
          fill={config.sole} // Midsole is usually main sole color
          stroke={getStroke("sole")}
          strokeWidth={getStrokeWidth("sole")}
          onClick={() => handlePartClick("sole")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />
        {/* Midsole Stitching */}
        <path
          d="M35,245 L545,255"
          stroke="rgba(0,0,0,0.2)"
          strokeWidth="2"
          strokeDasharray="4,3"
          fill="none"
          pointerEvents="none"
        />

        {/* 12. Outsole - Map to Sole (could be separate but binding to sole for now) */}
        <motion.path
          id="outsole"
          d="M30,285 L540,290 C540,305 520,315 500,315 L60,310 C40,305 30,295 30,285 Z"
          fill={config.sole} // Or darker shade if possible, simplifying to sole
          stroke={getStroke("sole")}
          strokeWidth={getStrokeWidth("sole")}
          onClick={() => handlePartClick("sole")}
          className="cursor-pointer hover:opacity-90 transition-colors duration-300"
          whileHover={{ filter: "brightness(1.1)" }}
        />

        {/* 3D Hint */}
        <text
          x="580"
          y="340"
          textAnchor="end"
          className="fill-gray-400 text-xs font-mono opacity-50 uppercase"
        >
          Custom Dunk Low
        </text>
      </motion.svg>
    </div>
  );
};
