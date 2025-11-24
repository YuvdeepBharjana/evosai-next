"use client";

import Image from "next/image";
import { useState } from "react";

type LogoVariant = "full" | "icon" | "text";
type LogoSize = "sm" | "md" | "lg" | "xl";

interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
  showText?: boolean;
}

const sizeMap = {
  sm: { width: 24, height: 24, text: "text-sm" },
  md: { width: 32, height: 32, text: "text-base" },
  lg: { width: 48, height: 48, text: "text-xl" },
  xl: { width: 64, height: 64, text: "text-2xl" },
};

export default function Logo({ variant = "full", size = "md", className = "", showText = true }: LogoProps) {
  const [logoError, setLogoError] = useState(true); // Start with error to show fallback
  
  const dimensions = sizeMap[size];
  
  // Determine which logo to use based on variant
  // Using the same logo file for all variants for now
  const logoSrc = "/logos/evosai-full.png";
  
  // Try to load the actual logo, fallback to text if it fails
  if (!logoError) {
    // Full logo already contains "EVOSAI" text, so no need to add extra text
    // Icon is just the geometric frame
    // Text variant is text-only
    
    // Using larger dimensions for full logo to maintain aspect ratio
    // PNG/JPG files need explicit dimensions
    const logoWidth = variant === "icon" 
      ? dimensions.width * 2  // Icon can be smaller
      : variant === "full"
      ? 200  // Full logo needs more width
      : 150; // Text variant
    
    const logoHeight = variant === "icon"
      ? dimensions.height * 2
      : variant === "full"
      ? 200   // Full logo height (square-ish for PNG)
      : 60;  // Text variant height
    
    return (
      <div className={`flex items-center ${className}`}>
        <Image
          src={logoSrc}
          alt="EVOS.AI"
          width={logoWidth}
          height={logoHeight}
          className="transition-transform duration-200 hover:scale-105"
          onError={() => setLogoError(true)}
          priority={variant === "full"}
          style={{
            width: variant === "icon" ? `${dimensions.width * 2}px` : "auto",
            height: variant === "icon" ? `${dimensions.height * 2}px` : "auto",
            maxWidth: variant === "full" ? "200px" : variant === "text" ? "180px" : `${dimensions.width * 2}px`,
            maxHeight: variant === "full" ? "200px" : variant === "text" ? "60px" : `${dimensions.height * 2}px`,
            objectFit: "contain",
          }}
        />
      </div>
    );
  }
  
  // Fallback: Simple text logo with futuristic styling
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`relative ${dimensions.text} font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent`}>
        EVOS
      </div>
      {variant === "full" && showText && (
        <span className={`${dimensions.text} font-semibold text-gray-900`}>AI</span>
      )}
    </div>
  );
}

