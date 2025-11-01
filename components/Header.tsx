import React from 'react';
import { AppleIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 md:px-8 flex items-center">
        <AppleIcon className="h-8 w-8 text-red-600 mr-3" />
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
          Apple Farmer's Assistant
        </h1>
      </div>
    </header>
  );
};
