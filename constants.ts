
import type { RoiData, ProductivityData, AutomationData } from './types';

export const ROI_DATA: RoiData[] = [
  { name: 'Q1 23', roi: 1.2 },
  { name: 'Q2 23', roi: 1.5 },
  { name: 'Q3 23', roi: 1.8 },
  { name: 'Q4 23', roi: 2.2 },
  { name: 'Q1 24', roi: 2.7 },
  { name: 'Q2 24', roi: 3.1 },
];

export const PRODUCTIVITY_DATA: ProductivityData[] = [
  { department: 'Support', before: 100, after: 140 },
  { department: 'Marketing', before: 80, after: 110 },
  { department: 'Entwicklung', before: 120, after: 150 },
  { department: 'HR', before: 60, after: 95 },
  { department: 'Finanzen', before: 90, after: 105 },
];

export const AUTOMATION_DATA: AutomationData[] = [
  { name: 'Automatisiert', value: 45 },
  { name: 'Manuell', value: 55 },
];

export const CHART_COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f97316', '#ec4899'];
