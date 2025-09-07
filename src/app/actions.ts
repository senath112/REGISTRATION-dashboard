'use server';

import { z } from 'zod';
import { applyNeonSynthwaveStyle } from '@/ai/flows/apply-neon-synthwave-style';

const StyleImageInput = z.object({
  photoDataUri: z.string().min(1, { message: 'Image data is required.' }),
});

export async function styleImageAction(prevState: any, formData: FormData) {
  const validatedFields = StyleImageInput.safeParse({
    photoDataUri: formData.get('photoDataUri'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.issues.map((i) => i.message).join(', '),
      styledPhotoDataUri: null,
    };
  }

  try {
    const result = await applyNeonSynthwaveStyle({
      photoDataUri: validatedFields.data.photoDataUri,
    });
    return {
      message: 'Image styled successfully!',
      styledPhotoDataUri: result.styledPhotoDataUri,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred while styling the image. Please try again.',
      styledPhotoDataUri: null,
    };
  }
}
