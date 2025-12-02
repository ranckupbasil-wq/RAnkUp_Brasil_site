import { LucideIcon } from 'lucide-react';

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ComparisonItem {
  feature: string;
  rankUp: boolean;
  others: boolean;
}

export interface Review {
  name: string;
  role: string;
  text: string;
  rating: number;
}
