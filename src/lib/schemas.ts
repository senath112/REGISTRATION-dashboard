import { z } from "zod";

export const registrationFormSchema = z.object({
  competition: z.enum(['rc-race', 'creative-car'], {
    errorMap: () => ({ message: 'Please select a competition.' }),
  }),
  fullName: z.string().min(2, {
    message: 'Full name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  rcCarModel: z.string().min(1, {
    message: 'Please enter your RC car model.',
  }),
  raceClass: z.enum(['Junior', 'Senior', 'Open'], {
    errorMap: () => ({ message: 'Please select a race class.' }),
  }),
});

export type RegistrationData = z.infer<typeof registrationFormSchema>;
