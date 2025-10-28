import React from 'react';
const EmptyState = ({ message, icon: Icon }) => (
  <div className="flex flex-col items-center justify-center py-16 text-gray-500">
    <Icon className="w-16 h-16 mb-4 text-gray-300" />
    <p className="text-lg">{message}</p>
  </div>
);

export default EmptyState;