
'use server';

import { z } from 'zod';
import { firestore } from '@/lib/firebase';
import { registrationFormSchema } from '@/lib/schemas';
import { addDoc, collection, doc, writeBatch } from 'firebase/firestore';

export async function registerUserAction(prevState: any, formData: FormData) {
  const validatedFields = registrationFormSchema.safeParse({
    competitions: formData.getAll('competitions'),
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    school: formData.get('school'),
    rcCarModel: formData.get('rcCarModel'),
    raceClass: formData.get('raceClass'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please check your inputs.',
      submission: null,
    };
  }
  
  const { competitions, raceClass, ...restData } = validatedFields.data;

  try {
    const batch = writeBatch(firestore);
    const mainDocRef = doc(collection(firestore, 'registrations'));
    
    competitions.forEach(competition => {
      const collectionPath = `${competition}/${raceClass}/registrations`;
      const docRef = doc(firestore, collectionPath, mainDocRef.id);
      batch.set(docRef, restData);
    });

    // Also save a master record for easier querying in admin
    batch.set(mainDocRef, {
      ...restData,
      raceClass,
      competitions,
    });
    
    await batch.commit();

    return {
      message: 'Registration successful!',
      submission: {
        id: mainDocRef.id.substring(0, 8).toUpperCase(),
        ...validatedFields.data,
      },
    };
  } catch (error) {
    console.error('Error saving to Firestore:', error);
    return {
      message: 'An error occurred while saving your registration. Please try again.',
      submission: null,
    };
  }
}
