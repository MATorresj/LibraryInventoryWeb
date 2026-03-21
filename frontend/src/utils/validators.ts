import { z } from 'zod';
import { BOOK_CATEGORIES } from './constants';

/**
 * 🔐 Schema de validación para Login
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('Debe ser un email válido'),
  password: z
    .string()
    .min(1, 'La contraseña es requerida')
    .min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * 📝 Schema de validación para Registro
 */
export const registerSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es requerido')
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre es demasiado largo'),
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('Debe ser un email válido'),
  password: z
    .string()
    .min(1, 'La contraseña es requerida')
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .max(100, 'La contraseña es demasiado larga'),
  confirmPassword: z
    .string()
    .min(1, 'Debes confirmar la contraseña'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export type RegisterFormData = z.infer<typeof registerSchema>;

/**
 * 📚 Schema de validación para crear/editar libro
 */
export const bookSchema = z.object({
  title: z
    .string()
    .min(1, 'El título es requerido')
    .max(200, 'El título es demasiado largo'),
  author: z
    .string()
    .min(1, 'El autor es requerido')
    .max(200, 'El nombre del autor es demasiado largo'),
  isbn: z
    .string()
    .min(1, 'El ISBN es requerido')
    .regex(/^(?:\d{10}|\d{13})$/, 'El ISBN debe tener 10 o 13 dígitos'),
  description: z
    .string()
    .min(1, 'La descripción es requerida')
    .max(1000, 'La descripción es demasiado larga'),
  categories: z
    .array(z.string())
    .min(1, 'Selecciona al menos una categoría')
    .max(5, 'Máximo 5 categorías'),
  quantity: z
    .number({
      required_error: 'La cantidad es requerida',
      invalid_type_error: 'La cantidad debe ser un número',
    })
    .int('La cantidad debe ser un número entero')
    .min(0, 'La cantidad no puede ser negativa')
    .max(1000, 'La cantidad es demasiado alta'),
  imageUrl: z.string().url('Debe ser una URL válida').optional().or(z.literal('')),
});

export type BookFormData = z.infer<typeof bookSchema>;

/**
 * 📝 Schema de validación para asignar libro
 */
export const assignBookSchema = z.object({
  userId: z.string().min(1, 'Selecciona un usuario'),
  expirationDays: z
    .number({
      required_error: 'Los días de préstamo son requeridos',
      invalid_type_error: 'Debe ser un número',
    })
    .int('Debe ser un número entero')
    .min(1, 'Mínimo 1 día')
    .max(90, 'Máximo 90 días'),
});

export type AssignBookFormData = z.infer<typeof assignBookSchema>;

/**
 * 🔍 Schema de validación para búsqueda
 */
export const searchSchema = z.object({
  query: z.string().max(200, 'La búsqueda es demasiado larga'),
  category: z.string().optional(),
  status: z.enum(['all', 'Disponible', 'No disponible']).optional(),
  sortBy: z.string().optional(),
});

export type SearchFormData = z.infer<typeof searchSchema>;

/**
 * 👤 Schema de validación para perfil de usuario
 */
export const profileSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es requerido')
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre es demasiado largo'),
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('Debe ser un email válido'),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

/**
 * 🔑 Schema de validación para cambio de contraseña
 */
export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, 'La contraseña actual es requerida'),
  newPassword: z
    .string()
    .min(1, 'La nueva contraseña es requerida')
    .min(6, 'La nueva contraseña debe tener al menos 6 caracteres')
    .max(100, 'La contraseña es demasiado larga'),
  confirmPassword: z
    .string()
    .min(1, 'Debes confirmar la nueva contraseña'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

/**
 * 📧 Schema de validación para recuperar contraseña
 */
export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('Debe ser un email válido'),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

/**
 * ✅ Validador personalizado: ISBN
 */
export const validateISBN = (isbn: string): boolean => {
  const cleanISBN = isbn.replace(/[\s-]/g, '');
  return /^(?:\d{10}|\d{13})$/.test(cleanISBN);
};

/**
 * ✅ Validador personalizado: Categoría válida
 */
export const validateCategory = (category: string): boolean => {
  return BOOK_CATEGORIES.includes(category as any);
};

/**
 * ✅ Validador personalizado: Email
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * ✅ Validador personalizado: Contraseña fuerte
 */
export const isStrongPassword = (password: string): boolean => {
  // Al menos 8 caracteres, una mayúscula, una minúscula, un número
  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return strongPasswordRegex.test(password);
};

/**
 * ✅ Validador personalizado: URL de imagen
 */
export const validateImageUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    return validExtensions.some(ext => parsedUrl.pathname.toLowerCase().endsWith(ext));
  } catch {
    return false;
  }
};
