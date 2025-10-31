
import React from 'react';
import type { BOMResult } from '../types';

interface BomDisplayProps {
  result: BOMResult | null;
  onReset: () => void;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
};

const BomDisplay: React.FC<BomDisplayProps> = ({ result, onReset }) => {
  return (
    <div className="bg-primary text-white rounded-xl shadow-lg p-6 sticky top-8">
       <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-extrabold">BOM Summary</h2>
        <button
            onClick={onReset}
            className="text-xs font-semibold bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition duration-150"
        >
            RESET
        </button>
       </div>
      
      {result ? (
        <div className="space-y-4">
            {/* Fabric Cost */}
            <div className="bg-white/10 p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-2">Fabric</h3>
                <div className="flex justify-between items-baseline">
                    <span className="text-sm opacity-80">Usage</span>
                    <span className="font-semibold">{result.fabricUsageYards.toFixed(2)} yards</span>
                </div>
                <div className="flex justify-between items-baseline">
                    <span className="text-sm opacity-80">Est. Waste</span>
                    <span className="font-semibold">{result.wastePercentage.toFixed(1)}%</span>
                </div>
                 <div className="flex justify-between items-baseline mt-1 pt-1 border-t border-white/20">
                    <span className="text-sm opacity-80">Total Cost</span>
                    <span className="font-bold text-lg text-secondary">{formatCurrency(result.fabricCost)}</span>
                </div>
            </div>

            {/* Accessories Cost */}
            {result.accessoriesCost > 0 && (
                 <div className="bg-white/10 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2">Accessories</h3>
                    <div className="space-y-1 max-h-24 overflow-y-auto pr-2">
                        {result.accessoryCosts.map(acc => (
                            <div key={acc.id} className="flex justify-between items-baseline text-sm">
                                <span className="opacity-80 truncate" title={acc.name}>{acc.name || 'Unnamed'}</span>
                                <span className="font-semibold">{formatCurrency(acc.cost)}</span>
                            </div>
                        ))}
                    </div>
                     <div className="flex justify-between items-baseline mt-2 pt-2 border-t border-white/20">
                        <span className="text-sm opacity-80">Total Cost</span>
                        <span className="font-bold text-lg text-secondary">{formatCurrency(result.accessoriesCost)}</span>
                    </div>
                </div>
            )}
           
            {/* Final Estimate */}
            <div className="pt-4 text-center space-y-2">
                <div className="text-sm font-medium opacity-80">Subtotal</div>
                <div className="text-4xl font-bold tracking-tight">{formatCurrency(result.subtotal)}</div>
                <div className="pt-2">
                    <div className="text-sm font-medium opacity-80">Final Estimated Range (±5%)</div>
                    <div className="text-xl font-semibold text-secondary">
                        {formatCurrency(result.lowerEstimate)} - {formatCurrency(result.upperEstimate)}
                    </div>
                </div>
            </div>
            
        </div>
      ) : (
        <div className="text-center py-12">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <p className="mt-4 text-lg opacity-70">
              Enter details to calculate your Bill of Materials.
            </p>
        </div>
      )}
    </div>
  );
};

export default BomDisplay;
