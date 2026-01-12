
import React from 'react';

export const SkeletonLoader: React.FC = () => (
  <div className="space-y-6 animate-pulse">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="h-32 bg-zinc-800 rounded-xl"></div>
      <div className="h-32 bg-zinc-800 rounded-xl"></div>
      <div className="h-32 bg-zinc-800 rounded-xl"></div>
    </div>
    <div className="h-64 bg-zinc-800 rounded-xl w-full"></div>
    <div className="h-48 bg-zinc-800 rounded-xl w-full"></div>
  </div>
);
