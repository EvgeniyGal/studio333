'use server';

/**
 * @fileOverview Flow to generate a personalized welcome email for new users with product recommendations.
 *
 * - generateWelcomeEmail - Function to generate the welcome email.
 * - GenerateWelcomeEmailInput - Input type for the generateWelcomeEmail function.
 * - GenerateWelcomeEmailOutput - Output type for the generateWelcomeEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWelcomeEmailInputSchema = z.object({
  userName: z.string().describe('The name of the user to personalize the email.'),
  email: z.string().email().describe('The email address of the user.'),
  productRecommendations: z.array(z.string()).describe('A list of product recommendations for the user.'),
  offers: z.array(z.string()).describe('A list of current offers available to the user.'),
});

export type GenerateWelcomeEmailInput = z.infer<typeof GenerateWelcomeEmailInputSchema>;

const GenerateWelcomeEmailOutputSchema = z.object({
  emailContent: z.string().describe('The generated content of the welcome email.'),
});

export type GenerateWelcomeEmailOutput = z.infer<typeof GenerateWelcomeEmailOutputSchema>;

export async function generateWelcomeEmail(input: GenerateWelcomeEmailInput): Promise<GenerateWelcomeEmailOutput> {
  return generateWelcomeEmailFlow(input);
}

const welcomeEmailPrompt = ai.definePrompt({
  name: 'welcomeEmailPrompt',
  input: {schema: GenerateWelcomeEmailInputSchema},
  output: {schema: GenerateWelcomeEmailOutputSchema},
  prompt: `You are an expert email marketing specialist. Your task is to create a personalized welcome email for new users of Bloom Boutique, a flower boutique. \

  Use the following information to craft the email:\
  - User Name: {{{userName}}}\
  - Email: {{{email}}}\
  - Product Recommendations: {{#each productRecommendations}}{{{this}}}\n{{/each}}\
  - Offers: {{#each offers}}{{{this}}}\n{{/each}}\

  The email should:
  - Be welcoming and friendly.
  - Highlight the product recommendations and offers.
  - Encourage the user to explore the Bloom Boutique website.
  - Have a professional and visually appealing design.

  Do not include any personally identifying information, like the user's password or full address.

  Output the complete HTML content of the email, including the subject line. The subject line should be short and engaging.`, // Updated prompt
});

const generateWelcomeEmailFlow = ai.defineFlow(
  {
    name: 'generateWelcomeEmailFlow',
    inputSchema: GenerateWelcomeEmailInputSchema,
    outputSchema: GenerateWelcomeEmailOutputSchema,
  },
  async input => {
    const {output} = await welcomeEmailPrompt(input);
    return output!;
  }
);
