"use client";
import React, { useMemo, useRef, useEffect } from 'react';
import './ShatterImage.css';

interface ShatterImageProps {
  imageUrl: string;
  rows?: number;
  cols?: number;
}

export default function ShatterImage({
  imageUrl,
  rows = 20,
  cols = 20
}: ShatterImageProps) {

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = 0;
    let isRunning = false;
    let currentMouseX = -1000;
    let currentMouseY = -1000;
    let targetMouseX = -1000;
    let targetMouseY = -1000;
    let isMouseInside = false;
    let containerW = container.offsetWidth;
    let containerH = container.offsetHeight;

    const resizeObserver = new ResizeObserver(([entry]) => {
      containerW = entry.contentRect.width;
      containerH = entry.contentRect.height;
    });
    resizeObserver.observe(container);

    const boxRecords = Array.from(
      container.querySelectorAll<HTMLElement>('.shatter-box')
    ).map((el, index) => ({
      el,
      row: Math.floor(index / cols),
      col: index % cols,
      lastIntensity: '0.000',
    }));

    const updateBoxes = () => {
      currentMouseX += (targetMouseX - currentMouseX) * 0.2;
      currentMouseY += (targetMouseY - currentMouseY) * 0.2;

      const radius = 90;
      const boxW = containerW / cols;
      const boxH = containerH / rows;
      let hasActiveIntensity = false;

      for (let i = 0; i < boxRecords.length; i++) {
        const record = boxRecords[i];
        const boxX = record.col * boxW + boxW / 2;
        const boxY = record.row * boxH + boxH / 2;

        const dx = boxX - currentMouseX;
        const dy = boxY - currentMouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let intensity = 0;
        if (dist < radius && dist > 0 && isMouseInside) {
          intensity = 1 - Math.pow(dist / radius, 1.2);
          if (intensity > 1) intensity = 1;
        }

        if (intensity > 0.001) {
          hasActiveIntensity = true;
        }

        const newIntensity = intensity.toFixed(3);
        if (record.lastIntensity !== newIntensity) {
          record.el.style.setProperty('--intensity', newIntensity);
          record.lastIntensity = newIntensity;
        }
      }

      if (isMouseInside || hasActiveIntensity) {
        animationFrameId = requestAnimationFrame(updateBoxes);
      } else {
        isRunning = false;
      }
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(updateBoxes);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
      if (!isMouseInside) {
        currentMouseX = targetMouseX;
        currentMouseY = targetMouseY;
      }
      isMouseInside = true;
      startLoop();
    };

    const handleMouseLeave = () => {
      isMouseInside = false;
      targetMouseX = -1000;
      targetMouseY = -1000;
      startLoop();
    };

    container.addEventListener('mousemove', handleMouseMove, { passive: true });
    container.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    return () => {
      resizeObserver.disconnect();
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [cols, rows]);

  const boxes = useMemo(() => {
    const tempBoxes = [];
    const pseudoRandom = (seed: number) => {
      const x = Math.sin(seed * 9999) * 10000;
      return x - Math.floor(x);
    };

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const index = i * cols + j + 1;
        tempBoxes.push({
          id: `${i}-${j}`,
          row: i,
          col: j,
          // Deterministic values for a slight jagged pixel effect at the edges without breaking hydration
          randomX: pseudoRandom(index) * 2 - 1,
          randomY: pseudoRandom(index * 13) * 2 - 1,
        });
      }
    }
    return tempBoxes;
  }, [rows, cols]);

  return (
    <div
      ref={containerRef}
      className="shatter-wrapper"
      style={{
        '--rows': rows,
        '--cols': cols,
      } as React.CSSProperties}
    >
      {boxes.map((box) => (
        <div
          key={box.id}
          className="shatter-box"
          data-intensity="0"
          style={{
            backgroundImage: `url(${imageUrl})`,
            '--col': box.col,
            '--row': box.row,
            '--randomX': box.randomX,
            '--randomY': box.randomY,
            '--intensity': '0'
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
