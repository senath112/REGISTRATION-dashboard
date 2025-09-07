'use server';

import { z } from 'zod';
import { applyNeonSynthwaveStyle } from '@/ai/flows/apply-neon-synthwave-style';
import { firestore } from '@/lib/firebase';
import { formSchema as registrationFormSchema } from '@/components/registration-form';
import { addDoc, collection } from 'firebase/firestore';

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

export async function registerUserAction(prevState: any, formData: FormData) {
  const validatedFields = registrationFormSchema.safeParse({
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    rcCarModel: formData.get('rcCarModel'),
    raceClass: formData.get('raceClass'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please check your inputs.',
      submission: null,
    };
  }

  try {
    await addDoc(collection(firestore, 'registrations'), validatedFields.data);
    return {
      message: 'Registration successful!',
      submission: validatedFields.data,
    };
  } catch (error) {
    console.error('Error saving to Firestore:', error);
    return {
      message: 'An error occurred while saving your registration. Please try again.',
      submission: null,
    };
  }
}
