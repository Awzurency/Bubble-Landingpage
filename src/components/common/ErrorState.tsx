
import React from 'react';
import { AlertCircle } from 'lucide-react';

export const ErrorState: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex flex-col items-center justify-center p-20 text-center">
    <AlertCircle className="text-rose-500 mb-4" size={48} />
    <h3 className="text-xl font-bold text-white mb-2">Something went wrong</h3>
    <p className="text-zinc-400 max-w-sm">{message}</p>
    <button 
      onClick={() => window.location.reload()}
      className="mt-6 px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
    >
      Retry Connection
    </button>
  </div>
);
