
import React, { useState, useEffect, useCallback } from 'react';
import type { FabricDetails, Accessory, BOMResult } from './types';
import FabricCalculator from './components/FabricCalculator';
import AccessoriesCalculator from './components/AccessoriesCalculator';
import BomDisplay from './components/BomDisplay';

const App: React.FC = () => {
  const [fabricDetails, setFabricDetails] = useState<FabricDetails>({
    width: '58',
    cost: '',
    pieceWidth: '',
    pieceLength: '',
    piecesPerProduct: '1',
  });

  const [accessories, setAccessories] = useState<Accessory[]>([]);
  const [bomResult, setBomResult] = useState<BOMResult | null>(null);
  
  const calculateBOM = useCallback(() => {
    const fabricWidth = parseFloat(fabricDetails.width) || 0;
    const fabricCostPerYard = parseFloat(fabricDetails.cost) || 0;
    const pieceWidth = parseFloat(fabricDetails.pieceWidth) || 0;
    const pieceLength = parseFloat(fabricDetails.pieceLength) || 0;
    const piecesPerProduct = parseInt(fabricDetails.piecesPerProduct, 10) || 0;

    if (!fabricWidth || !pieceWidth || !pieceLength || !piecesPerProduct) {
      setBomResult(null);
      return;
    }

    // Fabric Calculation
    const piecesAcross = Math.floor(fabricWidth / pieceWidth);
    if (piecesAcross === 0) {
      setBomResult(null);
      return; // Cannot cut pieces if they are wider than the fabric
    }
    
    const rowsNeeded = Math.ceil(piecesPerProduct / piecesAcross);
    const totalLengthInches = rowsNeeded * pieceLength;
    const fabricUsageYards = totalLengthInches / 36;
    const fabricCost = fabricUsageYards * fabricCostPerYard;

    const totalCutArea = piecesPerProduct * pieceWidth * pieceLength;
    const totalFabricAreaUsed = piecesAcross * pieceWidth * totalLengthInches;
    const wastePercentage = totalFabricAreaUsed > 0 ? ((totalFabricAreaUsed - totalCutArea) / totalFabricAreaUsed) * 100 : 0;


    // Accessories Calculation
    const accessoryCosts = accessories.map(acc => {
        const quantity = parseFloat(acc.quantity) || 0;
        const cost = parseFloat(acc.cost) || 0;
        return { id: acc.id, name: acc.name, cost: quantity * cost };
    });
    const accessoriesCost = accessoryCosts.reduce((sum, acc) => sum + acc.cost, 0);

    // Final BOM
    const subtotal = fabricCost + accessoriesCost;
    const lowerEstimate = subtotal * 0.95;
    const upperEstimate = subtotal * 1.05;

    setBomResult({
      fabricCost,
      accessoriesCost,
      subtotal,
      lowerEstimate,
      upperEstimate,
      fabricUsageYards,
      accessoryCosts,
      wastePercentage
    });
  }, [fabricDetails, accessories]);

  useEffect(() => {
    calculateBOM();
  }, [calculateBOM]);
  
  const handleReset = () => {
    setFabricDetails({
      width: '58',
      cost: '',
      pieceWidth: '',
      pieceLength: '',
      piecesPerProduct: '1',
    });
    setAccessories([]);
    setBomResult(null);
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-primary tracking-tight">
            Textile Bill of Materials Calculator
          </h1>
          <p className="mt-2 text-lg text-muted">
            Estimate fabric and accessory costs for your textile products with precision.
          </p>
        </header>
        
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <FabricCalculator details={fabricDetails} setDetails={setFabricDetails} />
            <AccessoriesCalculator accessories={accessories} setAccessories={setAccessories} />
          </div>
          <div className="lg:col-span-1">
             <BomDisplay result={bomResult} onReset={handleReset} />
          </div>
        </main>

        <footer className="text-center mt-12 text-muted text-sm">
            <p>&copy; {new Date().getFullYear()} Textile BOM Solutions. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
