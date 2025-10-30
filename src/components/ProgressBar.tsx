// src/components/ProgressBar.tsx
import React from "react";

interface ProgressBarProps {
  progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    // Outer container:
    // CHANGED: bg-neutral-700 is our new dark background
    <div className="w-full bg-neutral-700 rounded-full h-4 overflow-hidden">
      <div
        className="bg-blue-600 h-full rounded-full text-xs font-medium text-white text-center leading-4 transition-all duration-300"
        style={{ width: `${clampedProgress}%` }}
      >
        {clampedProgress > 10 && `${clampedProgress.toFixed(0)}%`}
      </div>
    </div>
  );
};

export default ProgressBar;
