export type LeadStatus = 'New' | 'Contacted' | 'Site Survey Done' | 'Installed';

export interface Lead {
  id?: string;
  userId: string;
  email?: string;
  name: string;
  phone: string;
  address: string;
  monthlyBill: string;
  preferredTime: string;
  status: LeadStatus;
  source?: 'Website' | 'Direct' | 'Referral';
  createdAt: any;
  updatedAt: any;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  role: 'user' | 'admin';
  createdAt: any;
}

export interface CalculationResult {
  systemSizeKw: number;
  totalCost: number;
  centralSubsidy: number;
  stateSubsidy: number;
  effectivePrice: number;
  monthlyGeneration: number;
  estimatedPanels: number;
}
