import { z } from "zod";

export const registrationFormSchema = z.object({
  competitions: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'You have to select at least one competition.',
  }),
  fullName: z.string().min(2, {
    message: 'Full name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  school: z.string().min(2, {
    message: 'School name must be at least 2 characters.',
  }),
  rcCarModel: z.string().min(1, {
    message: 'Please enter your RC car model.',
  }),
  raceClass: z.enum(['Junior', 'Senior', 'Open'], {
    errorMap: () => ({ message: 'Please select a race class.' }),
  }),
});

export type RegistrationFormData = z.infer<typeof registrationFormSchema>;

export interface RegistrationData extends RegistrationFormData {
  id: string;
}
