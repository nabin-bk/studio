'use server';

import { generateIntroduction } from '@/ai/flows/introduction';
import { z } from 'zod';

// AI Intro Generator Action
const introSchema = z.object({
  topic: z.string().min(1, { message: 'Please enter a name or company.' }),
  tone: z.enum(['friendly', 'professional'], {
    errorMap: () => ({ message: "Please select a tone." }),
  }),
});

interface IntroFormState {
  message?: string;
  errors?: {
    topic?: string[];
    tone?: string[];
    _form?: string[];
  };
}

export async function generateIntroAction(
  prevState: IntroFormState,
  formData: FormData
): Promise<IntroFormState> {
  const validatedFields = introSchema.safeParse({
    topic: formData.get('topic'),
    tone: formData.get('tone'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const introduction = await generateIntroduction(validatedFields.data);
    return { message: introduction, errors: {} };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { errors: { _form: [errorMessage] } };
  }
}

// Contact Form Action
const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    email: z.string().email("Invalid email address."),
    message: z.string().min(10, "Message must be at least 10 characters."),
});

interface ContactFormState {
    success: boolean;
    message: string;
    errors?: {
        name?: string[];
        email?: string[];
        message?: string[];
    }
}

export async function sendContactMessageAction(prevState: ContactFormState | null, formData: FormData): Promise<ContactFormState> {
    const validatedFields = contactSchema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
    });

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Failed to send message. Please check your inputs.",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }
    
    // Here you would typically send an email or save to a database.
    // For this example, we'll just log it and return a success message.
    console.log("Contact form submitted:", validatedFields.data);

    return { success: true, message: "Your message has been sent successfully!" };
}
