'use server';

import { db, Contact } from '@/lib/db';

export async function submitContact(data: {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
}): Promise<Contact> {
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    throw new Error('Invalid email format');
  }
  
  return db.addContact(data);
}