import React from 'react';

export function NexQLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="gradient-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <path d="M 60 20 A 40 40 0 1 0 92 82" stroke="white" strokeWidth="12" strokeLinecap="round" />
      <path d="M 65 65 L 95 95 L 115 75" stroke="url(#gradient-emerald)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="60" r="10" fill="url(#gradient-emerald)" />
    </svg>
  );
}