import React from 'react';
import { XCircleIcon } from './icons';

interface ErrorAlertProps {
  message: string;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ message }) => {
  return (
    <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4" role="alert">
      <div className="flex">
        <div className="py-1">
          <XCircleIcon className="h-5 w-5 text-red-400 mr-3" />
        </div>
        <div>
          <p className="text-sm text-red-700">{message}</p>
        </div>
      </div>
    </div>
  );
};
