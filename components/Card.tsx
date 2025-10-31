
import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  titleIcon?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children, className, titleIcon }) => {
  return (
    <div className={`bg-card rounded-xl shadow-md p-6 h-full ${className}`}>
      <div className="flex items-center mb-4">
        {titleIcon && <div className="mr-3 text-primary">{titleIcon}</div>}
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
};

export default Card;
