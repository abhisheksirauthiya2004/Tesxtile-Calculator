
import React from 'react';
import type { FabricDetails } from '../types';
import Card from './Card';

interface FabricCalculatorProps {
  details: FabricDetails;
  setDetails: (details: FabricDetails) => void;
}

const FabricIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 10.25l-4.5 4.5m0-4.5l4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const FabricCalculator: React.FC<FabricCalculatorProps> = ({ details, setDetails }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (value === '' || /^[0-9.]*$/.test(value)) {
        setDetails({ ...details, [name]: value });
    }
  };

  return (
    <Card title="Fabric Details" titleIcon={<FabricIcon />}>
      <InputGroup 
        label="Fabric Width (inches)" 
        name="width"
        value={details.width}
        onChange={handleChange}
        placeholder="e.g., 58"
      />
      <InputGroup 
        label="Fabric Cost ($ per Yard)" 
        name="cost"
        value={details.cost}
        onChange={handleChange}
        placeholder="e.g., 4.50"
      />
      <InputGroup 
        label="Piece Width (inches)"
        name="pieceWidth"
        value={details.pieceWidth}
        onChange={handleChange}
        placeholder="e.g., 18"
      />
      <InputGroup 
        label="Piece Length (inches)"
        name="pieceLength"
        value={details.pieceLength}
        onChange={handleChange}
        placeholder="e.g., 24"
      />
      <InputGroup 
        label="Pieces per Product"
        name="piecesPerProduct"
        value={details.piecesPerProduct}
        onChange={handleChange}
        placeholder="e.g., 2"
      />
    </Card>
  );
};

interface InputGroupProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
}

const InputGroup: React.FC<InputGroupProps> = ({ label, name, value, onChange, placeholder }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-muted mb-1">
            {label}
        </label>
        <input
            type="text"
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary transition duration-150"
        />
    </div>
);


export default FabricCalculator;
