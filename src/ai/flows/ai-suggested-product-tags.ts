'use server';
/**
 * @fileOverview AI-powered product tag suggestion flow.
 *
 * - suggestProductTags - A function that suggests product tags based on the product description.
 * - SuggestProductTagsInput - The input type for the suggestProductTags function.
 * - SuggestProductTagsOutput - The return type for the suggestProductTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProductTagsInputSchema = z.object({
  productDescription: z
    .string()
    .describe('The description of the product for which to suggest tags.'),
});
export type SuggestProductTagsInput = z.infer<typeof SuggestProductTagsInputSchema>;

const SuggestProductTagsOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of suggested tags for the product.'),
});
export type SuggestProductTagsOutput = z.infer<typeof SuggestProductTagsOutputSchema>;

export async function suggestProductTags(input: SuggestProductTagsInput): Promise<SuggestProductTagsOutput> {
  return suggestProductTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProductTagsPrompt',
  input: {schema: SuggestProductTagsInputSchema},
  output: {schema: SuggestProductTagsOutputSchema},
  prompt: `You are an expert in product categorization and tagging for e-commerce.

  Based on the following product description, suggest relevant tags to improve product discoverability and organization.

  Product Description: {{{productDescription}}}

  Provide a list of tags that are specific, descriptive, and relevant to the product. The tags should help users find the product when searching or browsing.
  Return only the tags, separated by commas.
  Limit the number of tags to 5.
  `,
});

const suggestProductTagsFlow = ai.defineFlow(
  {
    name: 'suggestProductTagsFlow',
    inputSchema: SuggestProductTagsInputSchema,
    outputSchema: SuggestProductTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
