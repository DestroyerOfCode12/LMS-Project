import { z } from 'zod';

export const bookSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  author: z.string().min(1, 'Author is required'),
  genre: z.string().min(1, 'Genre is required'),
  isbn: z.string()
    .min(10, 'ISBN must be 10 or 13 characters')
    .max(17, 'ISBN must be 10 or 13 characters')
    .refine((val) => {
      const cleanISBN = val.replace(/[-\s]/g, '');
      if (cleanISBN.length === 13) {
        return /^\d{13}$/.test(cleanISBN);
      }
      if (cleanISBN.length === 10) {
        return /^\d{9}[\dX]$/i.test(cleanISBN);
      }
      return false;
    }, 'Invalid ISBN format'),
  publishedYear: z.number()
    .min(1000, 'Invalid year')
    .max(new Date().getFullYear(), 'Year cannot be in the future'),
  coverUrl: z.string().url('Invalid URL').optional(),
});

export const borrowerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.coerce.string().regex(/^[0-9\-\+\(\)\s]{7,20}$/, 'Invalid phone number format'),
  address: z.string().optional(),
});

export const borrowSchema = z.object({
  bookId: z.string().min(1, 'Book is required'),
  borrowerId: z.string().min(1, 'Borrower is required'),
  dueDate: z.string().refine(
    (date) => new Date(date) > new Date(),
    'Due date must be in the future'
  ),
});