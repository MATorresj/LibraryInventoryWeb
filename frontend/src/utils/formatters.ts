import { format, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { Timestamp } from 'firebase/firestore';

/**
 * 📅 Formatea un Timestamp de Firebase a string legible
 */
export const formatTimestamp = (timestamp: Timestamp | null | undefined): string => {
  if (!timestamp) return 'Sin fecha';

  try {
    const date = timestamp.toDate();
    return format(date, 'dd/MM/yyyy', { locale: es });
  } catch (error) {
    console.error('Error formateando timestamp:', error);
    return 'Fecha inválida';
  }
};

/**
 * 🕐 Formatea un Timestamp con hora
 */
export const formatTimestampWithTime = (timestamp: Timestamp | null | undefined): string => {
  if (!timestamp) return 'Sin fecha';

  try {
    const date = timestamp.toDate();
    return format(date, 'dd/MM/yyyy HH:mm', { locale: es });
  } catch (error) {
    console.error('Error formateando timestamp:', error);
    return 'Fecha inválida';
  }
};

/**
 * ⏱️ Formatea un Timestamp a tiempo relativo ("hace 2 días")
 */
export const formatRelativeTime = (timestamp: Timestamp | null | undefined): string => {
  if (!timestamp) return 'Fecha desconocida';

  try {
    const date = timestamp.toDate();
    return formatDistanceToNow(date, { addSuffix: true, locale: es });
  } catch (error) {
    console.error('Error formateando tiempo relativo:', error);
    return 'Fecha inválida';
  }
};

/**
 * 📅 Convierte Date a Timestamp de Firebase
 */
export const dateToTimestamp = (date: Date): Timestamp => {
  return Timestamp.fromDate(date);
};

/**
 * 📊 Formatea un número como cantidad
 * Ejemplos: 1 libro, 5 libros
 */
export const formatQuantity = (quantity: number, singular: string, plural: string): string => {
  return `${quantity} ${quantity === 1 ? singular : plural}`;
};

/**
 * 📝 Trunca un texto a un máximo de caracteres
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

/**
 * 🔤 Capitaliza la primera letra de un string
 */
export const capitalize = (text: string): string => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

/**
 * 📧 Oculta parcialmente un email para privacidad
 * Ejemplo: john@example.com -> j***@example.com
 */
export const maskEmail = (email: string): string => {
  const [localPart, domain] = email.split('@');
  if (!domain) return email;

  const maskedLocal = localPart.charAt(0) + '***';
  return `${maskedLocal}@${domain}`;
};

/**
 * 🔢 Formatea un ISBN para mejor legibilidad
 * Ejemplo: 9781234567890 -> 978-1-234-56789-0
 */
export const formatISBN = (isbn: string): string => {
  // Eliminar espacios y guiones
  const cleanISBN = isbn.replace(/[\s-]/g, '');

  if (cleanISBN.length === 13) {
    // ISBN-13: 978-1-234-56789-0
    return `${cleanISBN.substring(0, 3)}-${cleanISBN.substring(3, 4)}-${cleanISBN.substring(4, 7)}-${cleanISBN.substring(7, 12)}-${cleanISBN.substring(12)}`;
  } else if (cleanISBN.length === 10) {
    // ISBN-10: 1-234-56789-0
    return `${cleanISBN.substring(0, 1)}-${cleanISBN.substring(1, 4)}-${cleanISBN.substring(4, 9)}-${cleanISBN.substring(9)}`;
  }

  return cleanISBN;
};

/**
 * 📋 Formatea un array como lista legible
 * Ejemplo: ['a', 'b', 'c'] -> "a, b y c"
 */
export const formatList = (items: string[]): string => {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} y ${items[1]}`;

  const allButLast = items.slice(0, -1).join(', ');
  const last = items[items.length - 1];
  return `${allButLast} y ${last}`;
};

/**
 * 🎨 Genera iniciales de un nombre
 * Ejemplo: "Juan Pérez" -> "JP"
 */
export const getInitials = (name: string): string => {
  if (!name) return '';

  const parts = name.trim().split(' ');
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }

  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

/**
 * 🔍 Normaliza texto para búsqueda (elimina acentos, convierte a minúsculas)
 */
export const normalizeForSearch = (text: string): string => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
};

/**
 * 📈 Formatea un porcentaje
 */
export const formatPercentage = (value: number): string => {
  return `${Math.round(value)}%`;
};
