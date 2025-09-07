'use server';
/**
 * @fileOverview Applies a Neon/Synthwave style to an image.
 *
 * - applyNeonSynthwaveStyle - A function that applies the Neon/Synthwave style to an image.
 * - ApplyNeonSynthwaveStyleInput - The input type for the applyNeonSynthwaveStyle function.
 * - ApplyNeonSynthwaveStyleOutput - The return type for the applyNeonSynthwaveStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ApplyNeonSynthwaveStyleInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to apply the Neon/Synthwave style to, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ApplyNeonSynthwaveStyleInput = z.infer<typeof ApplyNeonSynthwaveStyleInputSchema>;

const ApplyNeonSynthwaveStyleOutputSchema = z.object({
  styledPhotoDataUri: z
    .string()
    .describe("The photo with the Neon/Synthwave style applied, as a data URI."),
});
export type ApplyNeonSynthwaveStyleOutput = z.infer<typeof ApplyNeonSynthwaveStyleOutputSchema>;

export async function applyNeonSynthwaveStyle(
  input: ApplyNeonSynthwaveStyleInput
): Promise<ApplyNeonSynthwaveStyleOutput> {
  return applyNeonSynthwaveStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'applyNeonSynthwaveStylePrompt',
  input: {schema: ApplyNeonSynthwaveStyleInputSchema},
  output: {schema: ApplyNeonSynthwaveStyleOutputSchema},
  prompt: [
    {
      media: {url: '{{photoDataUri}}'},
    },
    {
      text: 'Apply a Neon/Synthwave style to the image.',
    },
  ],
  config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
});

const applyNeonSynthwaveStyleFlow = ai.defineFlow(
  {
    name: 'applyNeonSynthwaveStyleFlow',
    inputSchema: ApplyNeonSynthwaveStyleInputSchema,
    outputSchema: ApplyNeonSynthwaveStyleOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.photoDataUri}},
        {text: 'Apply a Neon/Synthwave style to the image.'},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    return {styledPhotoDataUri: media.url!};
  }
);
