
// Import React to resolve the 'React' namespace for ReactNode types
import React from 'react';

export interface SlideData {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
}

export interface ReturnOption {
  days: number;
  option: string;
  salary: string;
}
