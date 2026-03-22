'use client';
import React from 'react';

const IconButton = ({ 
  onClick, 
  src,
  alt = "icon",
  size = 'md', 
  disabled = false,
  className = '',
  fillStyleCss = '',
  padding = '',
  ...props
}) => {
  const sizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8', 
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  // Parse padding from string format like "t=8px,r=8px,b=8px,l=8px"
  const parsePadding = (paddingStr) => {
    if (!paddingStr) return '';
    const paddingMap = { t: 'pt', r: 'pr', b: 'pb', l: 'pl' };
    return paddingStr.split(',').map(p => {
      const [side, value] = p.split('=');
      const tailwindSide = paddingMap[side];
      const numValue = parseInt(value);
      if (numValue === 4) return `${tailwindSide}-1`;
      if (numValue === 8) return `${tailwindSide}-2`;
      if (numValue === 12) return `${tailwindSide}-3`;
      if (numValue === 16) return `${tailwindSide}-4`;
      return `${tailwindSide}-[${value}]`;
    }).join(' ');
  };

  // Parse background color from fillStyleCss
  const parseBackground = (fillStyle) => {
    if (!fillStyle) return '';
    if (fillStyle.includes('background-color=#e47a09')) return 'bg-global-3';
    return '';
  };

  const paddingClasses = parsePadding(padding);
  const backgroundClasses = parseBackground(fillStyleCss);

  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`
        ${sizes[size]}
        ${paddingClasses}
        ${backgroundClasses}
        transition-all 
        duration-200 
        ease-in-out
        focus:outline-none 
        focus:ring-2
        focus:ring-opacity-50
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105 active:scale-95'} 
        inline-flex
        items-center
        justify-center
        rounded
        ${className}
      `.trim().replace(/\s+/g, ' ')}
      aria-disabled={disabled}
      {...props}
    >
      <img 
        src={src} 
        alt={alt}
        className="w-full h-full object-contain"
      />
    </button>
  );
};

export default IconButton;