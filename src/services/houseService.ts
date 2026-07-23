import { House } from '../types/House';
// import { apiClient } from './apiClient';

const HARDCODED_HOUSES: House[] = [
  { houseName: 'Maple Cottage', housePrice: 350000, downPaymentPercent: 0.1 },
  { houseName: 'Riverside Villa', housePrice: 785000, downPaymentPercent: 0.2 },
  { houseName: 'Downtown Loft', housePrice: 455000, downPaymentPercent: 0.15 },
  { houseName: 'Hilltop Estate', housePrice: 1250000, downPaymentPercent: 0.25 },
  { houseName: 'Suburban Ranch', housePrice: 289000, downPaymentPercent: 0.05 },
];

/**
 * Middle layer between the UI and the (not-yet-built) Python FastAPI backend.
 * Once the backend exposes GET /houses, swap the hardcoded return for the
 * commented apiClient call below.
 */
export async function getHouses(): Promise<House[]> {
  // return apiClient.get<House[]>('/houses');
  return Promise.resolve(HARDCODED_HOUSES);
}
