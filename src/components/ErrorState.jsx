import React from 'react';
import { AlertCircle } from 'lucide-react';
const ErrorState = ({ message }) => (
  <div className="flex flex-col items-center justify-center py-16 text-red-500">
    <AlertCircle className="w-16 h-16 mb-4" />
    <p className="text-lg font-semibold mb-2">Oops! Something went wrong</p>
    <p className="text-sm text-gray-600">{message}</p>
  </div>
);

export default ErrorState;