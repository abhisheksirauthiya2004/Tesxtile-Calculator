
export interface FabricDetails {
  width: string; // inches
  cost: string;  // per yard
  pieceWidth: string; // inches
  pieceLength: string; // inches
  piecesPerProduct: string;
}

export interface Accessory {
  id: string;
  name: string;
  quantity: string;
  cost: string; // per unit
}

export interface BOMResult {
  fabricCost: number;
  accessoriesCost: number;
  subtotal: number;
  lowerEstimate: number;
  upperEstimate: number;
  fabricUsageYards: number;
  accessoryCosts: { id: string; name: string; cost: number }[];
  wastePercentage: number;
}
