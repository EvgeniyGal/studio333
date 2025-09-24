'use server';

import { generateProductDescription } from '@/ai/flows/generate-product-descriptions';
import { suggestProductTags } from '@/ai/flows/ai-suggested-product-tags';

export async function generateDescriptionAction(formData: {
  productName: string;
  flowerType: string;
  occasion: string;
  style: string;
  colorPalette: string;
}) {
  try {
    const result = await generateProductDescription(formData);
    return { success: true, description: result.description };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate description.' };
  }
}

export async function suggestTagsAction(productDescription: string) {
    if (!productDescription.trim()) {
        return { success: false, error: 'Product description is required to suggest tags.' };
    }
  try {
    const result = await suggestProductTags({ productDescription });
    return { success: true, tags: result.tags };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to suggest tags.' };
  }
}
