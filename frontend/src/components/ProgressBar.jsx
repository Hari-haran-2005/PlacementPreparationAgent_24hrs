import React from 'react';

export function ProgressBar({ 
  value = 0, 
  max = 100, 
  showValue = false, 
  color = 'brand',
  size = 'md',
  className = ''
}) {
  const percentage = Math.min(Math.max(0, Math.round((value / max) * 100)), 100);
  
  const colors = {
    brand: 'bg-brand-600',
    green: 'bg-emerald-500',
    yellow: 'bg-amber-500',
    red: 'bg-rose-500'
  };

  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4'
  };

  return (
    <div className={`w-full ${className}`}>
      {showValue && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-semibold text-slate-500">Progress</span>
          <span className="text-xs font-bold text-slate-700">{percentage}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full overflow-hidden ${sizes[size]}`}>
        <div 
          className={`h-full rounded-full transition-all duration-500 ease-out ${colors[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function CircularProgress({
  value = 0,
  size = 120,
  strokeWidth = 10,
  color = 'brand',
  className = ''
}) {
  const percentage = Math.min(Math.max(0, Math.round(value)), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const strokeColors = {
    brand: 'stroke-brand-600',
    green: 'stroke-emerald-500',
    yellow: 'stroke-amber-500',
    red: 'stroke-rose-500'
  };

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg className="transform -rotate-90 w-full h-full">
        {/* Background Circle */}
        <circle
          className="stroke-slate-100"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Foreground Circle */}
        <circle
          className={`transition-all duration-700 ease-out ${strokeColors[color]}`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      {/* Center Text */}
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-extrabold text-slate-800">{percentage}%</span>
      </div>
    </div>
  );
}
