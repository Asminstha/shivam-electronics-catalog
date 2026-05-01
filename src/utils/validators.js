import { z } from 'zod';


export const productSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000),
  price: z.string()
    .transform((val) => {
      const num = parseFloat(val);
      if (isNaN(num)) throw new Error('Price must be a valid number');
      return num;
    })
    .refine((val) => val > 0, 'Price must be greater than 0'),
  category: z.string().min(1, 'Please select a category'),
  inStock: z.boolean().default(true),
  stockQuantity: z.string()
    .transform((val) => {
      const num = parseInt(val, 10);
      if (isNaN(num)) throw new Error('Stock must be a valid number');
      return num;
    })
    .refine((val) => val >= 0, 'Stock cannot be negative'),
});
export const loginSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});