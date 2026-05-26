import React from 'react';

export const GlobalBackground3D = () => {
  const stars = Array.from({ length: 150 }, (_, i) => ({
    id: i,
    size: Math.random() * 10 + 3,
    left: Math.random() * 100,
    top: Math.random() * 100,
    opacity: Math.random() * 0.5 + 0.3,
    duration: 3 + Math.random() * 5,
    delay: Math.random() * 4,
    moveX: (Math.random() - 0.5) * 50,
    moveY: (Math.random() - 0.5) * 50,
  }));

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-black overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.left}%`,
            top: `${star.top}%`,
            opacity: star.opacity,
            animation: `moveStar ${star.duration}s ease-in-out infinite alternate`,
            animationDelay: `${star.delay}s`,
            '--moveX': `${star.moveX}px`,
            '--moveY': `${star.moveY}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};