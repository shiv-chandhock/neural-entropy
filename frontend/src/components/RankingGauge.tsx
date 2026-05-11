import React, { useEffect, useState } from 'react';

interface RankingGaugeProps {
  score: number;       // The ranking/score out of 100
  size?: number;       // The size of the circle in pixels
  strokeWidth?: number;// Thickness of the bar
}

const RankingGauge: React.FC<RankingGaugeProps> = ({ 
  score, 
  size = 120, 
  strokeWidth = 10 
}) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animate the score on mount
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  // Calculate how much of the stroke to offset based on the score (0-100)
  const offset = circumference - (animatedScore / 100) * circumference;

  // Determine color based on the score
  const getColor = (val: number) => {
    if (val >= 80) return 'text-emerald-500';
    if (val >= 60) return 'text-indigo-500';
    if (val >= 40) return 'text-amber-500';
    return 'text-red-500';
  };

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* SVG Container */}
      <svg className="transform -rotate-90 w-full h-full">
        {/* Background Track Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-gray-200 dark:text-gray-700"
        />
        {/* Foreground Progress Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${getColor(animatedScore)} transition-all duration-1000 ease-out`}
        />
      </svg>
      
      {/* Ranking Text in the Center */}
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-800 dark:text-white" style={{ transition: 'color 0.3s' }}>
          {animatedScore}
        </span>
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
          Rank
        </span>
      </div>
    </div>
  );
};

export default RankingGauge;
