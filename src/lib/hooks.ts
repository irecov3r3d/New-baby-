import { ProductPackage, EngineState } from '../types';

export const useProductEngine = () => {
  const generateProduct = async (state: EngineState): Promise<ProductPackage> => {
    const response = await fetch('/api/generate-product', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state }),
    });

    if (!response.ok) {
      throw new Error('Failed to generate product');
    }

    return response.json();
  };

  return { generateProduct };
};
