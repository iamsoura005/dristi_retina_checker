import React, { useEffect, useRef, useState } from 'react';
import { ColorPlate as ColorPlateType, DotPattern, CanvasConfig } from '../../types/colorTest';

interface ColorPlateProps {
  plate: ColorPlateType;
  size: number;
  onPlateReady?: () => void;
}

const ColorPlate: React.FC<ColorPlateProps> = ({ plate, size, onPlateReady }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsLoading(true);

    // Set up canvas configuration with higher quality
    const config: CanvasConfig = {
      width: size,
      height: size,
      centerX: size / 2,
      centerY: size / 2,
      plateRadius: (size / 2) - 20,
      dotCount: 600, // Increased for better quality
      minDotSize: 6,
      maxDotSize: 16
    };

    // Enable high DPI rendering
    const dpr = window.devicePixelRatio || 1;
    canvas.width = config.width * dpr;
    canvas.height = config.height * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = config.width + 'px';
    canvas.style.height = config.height + 'px';

    // Clear canvas with anti-aliasing
    ctx.clearRect(0, 0, config.width, config.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Generate and draw dot patterns
    setTimeout(() => {
      const dots = generateDotPattern(plate, config);

      // Draw dots with better quality
      dots.forEach(dot => {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, 2 * Math.PI);
        ctx.fillStyle = dot.color;
        ctx.fill();

        // Add subtle shadow for depth
        if (dot.isNumberDot) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
          ctx.shadowBlur = 1;
          ctx.shadowOffsetX = 0.5;
          ctx.shadowOffsetY = 0.5;
        }
      });

      setIsLoading(false);
      onPlateReady?.();
    }, 100);

  }, [plate, size, onPlateReady]);

  const generateDotPattern = (plate: ColorPlateType, config: CanvasConfig): DotPattern[] => {
    const dots: DotPattern[] = [];
    const { centerX, centerY, plateRadius, dotCount, minDotSize, maxDotSize } = config;

    // Calculate number pattern dimensions
    const patternWidth = plate.numberPattern[0]?.length || 10;
    const patternHeight = plate.numberPattern.length;
    const cellWidth = (plateRadius * 1.4) / patternWidth;
    const cellHeight = (plateRadius * 1.4) / patternHeight;

    // Starting position for the pattern (centered)
    const startX = centerX - (patternWidth * cellWidth) / 2;
    const startY = centerY - (patternHeight * cellHeight) / 2;

    // Generate background dots first
    for (let i = 0; i < dotCount; i++) {
      let x, y, radius;
      let attempts = 0;

      // Try to place dot within circular boundary
      do {
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.sqrt(Math.random()) * plateRadius; // Better distribution
        x = centerX + distance * Math.cos(angle);
        y = centerY + distance * Math.sin(angle);
        radius = minDotSize + Math.random() * (maxDotSize - minDotSize);
        attempts++;
      } while (attempts < 50 && (
        Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2) + radius > plateRadius
      ));

      if (attempts >= 50) continue;

      // Determine if this dot should be part of the number
      const isNumberDot = isInNumberPattern(x, y, startX, startY, cellWidth, cellHeight, plate.numberPattern);

      // Choose color based on whether it's part of the number
      const colorArray = isNumberDot ? plate.colors.number : plate.colors.background;
      const color = colorArray[Math.floor(Math.random() * colorArray.length)];

      // Add some color variation for realism
      const colorVariation = addColorVariation(color);

      dots.push({
        x,
        y,
        radius,
        color: colorVariation,
        isNumberDot
      });
    }

    return dots;
  };

  const addColorVariation = (baseColor: string): string => {
    // Add slight random variation to make colors more realistic
    const hex = baseColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    const variation = 15; // Max variation
    const newR = Math.max(0, Math.min(255, r + (Math.random() - 0.5) * variation));
    const newG = Math.max(0, Math.min(255, g + (Math.random() - 0.5) * variation));
    const newB = Math.max(0, Math.min(255, b + (Math.random() - 0.5) * variation));

    return `rgb(${Math.round(newR)}, ${Math.round(newG)}, ${Math.round(newB)})`;
  };

  const isInNumberPattern = (
    x: number, 
    y: number, 
    startX: number, 
    startY: number, 
    cellWidth: number, 
    cellHeight: number, 
    pattern: number[][]
  ): boolean => {
    // Calculate which cell this dot is in
    const cellX = Math.floor((x - startX) / cellWidth);
    const cellY = Math.floor((y - startY) / cellHeight);

    // Check if within pattern bounds
    if (cellY < 0 || cellY >= pattern.length || cellX < 0 || cellX >= pattern[0].length) {
      return false;
    }

    // Return whether this cell should be part of the number
    return pattern[cellY][cellX] === 1;
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: '2rem'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '50%',
        padding: '10px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
      }}>
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
          style={{
            borderRadius: '50%',
            display: 'block'
          }}
        />
      </div>
    </div>
  );
};

export default ColorPlate;
