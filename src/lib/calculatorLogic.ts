import { CalculationResult } from '@/src/types';

export function calculateSolar(monthlyBillOrKw: number, isKw: boolean = false): CalculationResult {
  let systemSizeKw: number;
  
  if (isKw) {
    systemSizeKw = Number(monthlyBillOrKw);
  } else {
    // Estimating units: Average price per unit is roughly ₹7 in Odisha
    const unitsPerMonth = monthlyBillOrKw / 7;
    // 1 kW solar generates ~120-130 units per month on average in Odisha
    systemSizeKw = Math.max(1, Math.ceil(unitsPerMonth / 120));
  }

  // Market cost: roughly ₹60,000 - ₹75,000 per kW including installation
  // Pricing usually decreases slightly as capacity increases
  const costPerKw = systemSizeKw <= 3 ? 65000 : 60000;
  const totalCost = systemSizeKw * costPerKw;

  // PM Surya Ghar Central Subsidy
  // Up to 2 kW: 30,000 per kW
  // Next 1 kW: 18,000
  // Total Max: 78,000
  let centralSubsidy = 0;
  if (systemSizeKw <= 2) {
    centralSubsidy = systemSizeKw * 30000;
  } else {
    centralSubsidy = 60000 + Math.min(1, systemSizeKw - 2) * 18000;
  }
  centralSubsidy = Math.min(centralSubsidy, 78000);

  // Odisha State Subsidy (Max up to 60,000)
  // Assuming 20k per kW up to 3kW
  let stateSubsidy = Math.min(systemSizeKw * 20000, 60000);

  const effectivePrice = totalCost - centralSubsidy - stateSubsidy;
  
  // Generation logic: One 580W panel generates ~90 Units/Month
  // 1 kW (~1000W) is roughly 1.72 panels of 580W
  const monthlyGeneration = (systemSizeKw * 1000 / 580) * 90;
  const estimatedPanels = Math.ceil(systemSizeKw * 1000 / 580);

  return {
    systemSizeKw,
    totalCost,
    centralSubsidy,
    stateSubsidy,
    effectivePrice: Math.max(0, effectivePrice),
    monthlyGeneration: Math.round(monthlyGeneration),
    estimatedPanels
  };
}
