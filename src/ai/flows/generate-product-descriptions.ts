'use server';

/**
 * @fileOverview An AI agent for generating product descriptions.
 *
 * - generateProductDescription - A function that generates a product description.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  flowerType: z.string().describe('The type of flowers used in the product.'),
  occasion: z.string().describe('The occasion for which the product is suitable.'),
  style: z.string().describe('The style of the product (e.g., modern, classic, rustic).'),
  colorPalette: z
    .string()
    .describe('The color palette of the product (e.g., pastel, vibrant, monochromatic).'),
  additionalDetails: z.string().optional().describe('Any additional details about the product.'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('The generated product description.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

export async function generateProductDescription(
  input: GenerateProductDescriptionInput
): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating compelling product descriptions for a flower boutique.

  Based on the following information, write an engaging and detailed product description:

  Product Name: {{productName}}
  Flower Type: {{flowerType}}
  Occasion: {{occasion}}
  Style: {{style}}
  Color Palette: {{colorPalette}}
  Additional Details: {{additionalDetails}}

  The description should highlight the unique features and benefits of the product, appealing to customers looking for the perfect floral arrangement.
  Focus on the visual appeal, emotional connection, and suitability for the specified occasion. Aim for a tone that is both informative and persuasive.
  Do not include any pricing information.
  Make the product sound desirable and elegant, so that customers will purchase the product.
  Be creative and use evocative language to capture the essence of the arrangement.`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
