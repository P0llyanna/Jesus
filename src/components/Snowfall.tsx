import React from 'react';
import './Snowfall.css';

interface Snowflake {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
}

const SNOWFLAKES: Snowflake[] = Array.from({ length: 75 }, (_, index) => ({
  id: index,
  left: `${(index * 19 + (index % 5) * 7) % 100}%`,
  size: `${3 + (index % 5) * 1.75}px`,
  duration: `${7 + (index % 7) * 1.5}s`,
  delay: `${-((index * 1.3) % 16)}s`,
  opacity: 0.28 + (index % 5) * 0.13,
}));

export const Snowfall: React.FC = () => {
  return (
    <div className="snowfall" aria-hidden="true">
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowfall__flake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
          }}
        />
      ))}
    </div>
  );
};
