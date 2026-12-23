import React from 'react';
import { Category } from '../types/museum';
import { WoodenCabinet } from './WoodenCabinet';

interface CategoryCardProps {
  category: Category;
  specimenCount: number;
  index?: number;
}

export const CategoryCard: React.FC<CategoryCardProps> = (props) => {
  return <WoodenCabinet {...props} />;
};
