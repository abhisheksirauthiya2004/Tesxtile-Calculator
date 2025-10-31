
import React from 'react';
import type { Accessory } from '../types';
import Card from './Card';

interface AccessoriesCalculatorProps {
  accessories: Accessory[];
  setAccessories: (accessories: Accessory[]) => void;
}

const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const AccessoriesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
);

const AccessoriesCalculator: React.FC<AccessoriesCalculatorProps> = ({ accessories, setAccessories }) => {
  const handleAddAccessory = () => {
    setAccessories([...accessories, { id: Date.now().toString(), name: '', quantity: '1', cost: '' }]);
  };

  const handleRemoveAccessory = (id: string) => {
    setAccessories(accessories.filter(acc => acc.id !== id));
  };

  const handleChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const isNumericField = name === 'quantity' || name === 'cost';
    if (isNumericField && value !== '' && !/^[0-9.]*$/.test(value)) {
        return;
    }

    setAccessories(accessories.map(acc => 
      acc.id === id ? { ...acc, [name]: value } : acc
    ));
  };

  return (
    <Card title="Accessories" titleIcon={<AccessoriesIcon />}>
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {accessories.map((acc) => (
          <div key={acc.id} className="grid grid-cols-12 gap-2 items-center">
            <input
              type="text"
              name="name"
              value={acc.name}
              onChange={(e) => handleChange(acc.id, e)}
              placeholder="Name (e.g., Zipper)"
              className="col-span-4 px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary text-sm"
            />
            <input
              type="text"
              name="quantity"
              value={acc.quantity}
              onChange={(e) => handleChange(acc.id, e)}
              placeholder="Qty"
              className="col-span-3 px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary text-sm"
            />
            <input
              type="text"
              name="cost"
              value={acc.cost}
              onChange={(e) => handleChange(acc.id, e)}
              placeholder="Cost/unit"
              className="col-span-3 px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary text-sm"
            />
            <div className="col-span-2 flex justify-end">
              <button onClick={() => handleRemoveAccessory(acc.id)} className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full transition duration-150">
                  <TrashIcon />
              </button>
            </div>
          </div>
        ))}
         {accessories.length === 0 && (
            <p className="text-center text-muted py-4">No accessories added yet.</p>
        )}
      </div>
      <button 
        onClick={handleAddAccessory} 
        className="w-full mt-4 flex items-center justify-center bg-secondary text-white font-semibold py-2 px-4 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary transition duration-150"
      >
        <PlusIcon />
        Add Accessory
      </button>
    </Card>
  );
};

export default AccessoriesCalculator;
