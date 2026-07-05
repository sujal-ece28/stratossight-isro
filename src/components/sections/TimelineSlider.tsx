import { useState } from 'react';
import { motion } from 'framer-motion';

interface TimelineSliderProps {
  min?: number;
  max?: number;
  value: number;
  onChange: (v: number) => void;
  labels?: string[];
}

export function TimelineSlider({ min = 0, max = 23, value, onChange, labels }: TimelineSliderProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-[#7ba3c8]">
        <span>Time: {labels ? labels[value] : `${value}:00`}</span>
        <span className="text-[#00c8ff]">UTC+5:30</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #00c8ff ${((value - min) / (max - min)) * 100}%, rgba(0,200,255,0.15) 0%)`,
          }}
        />
      </div>
      {labels && (
        <div className="flex justify-between text-[10px] text-[#4a6a8a]">
          <span>{labels[0]}</span>
          <span>{labels[Math.floor(labels.length / 2)]}</span>
          <span>{labels[labels.length - 1]}</span>
        </div>
      )}
    </div>
  );
}
