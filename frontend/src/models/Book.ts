import { Timestamp } from 'firebase/firestore';

/**
 * 📚 Modelo de datos para libros
 * Exactamente igual al modelo Book.kt de la aplicación móvil Android
 */
export interface Book {
  /** ID único del libro (generado por Firestore) */
  id: string;

  /** Título del libro */
  title: string;

  /** Descripción detallada del libro */
  description: string;

  /** Nombre del autor */
  author: string;

  /** Código ISBN del libro */
  isbn: string;

  /** Categorías a las que pertenece el libro */
  categories: string[];

  /** URL de la imagen de portada (Firebase Storage) */
  imageUrl?: string;

  /** Cantidad de ejemplares disponibles */
  quantity: number;

  /** Estado del libro: 'Disponible' | 'No disponible' */
  status: 'Disponible' | 'No disponible';

  /** Array de UIDs de usuarios a quienes está asignado */
  assignedTo?: string[];

  /** Array de nombres de usuarios */
  assignedWithNames?: string[];

  /** Array de emails de usuarios */
  assignedToEmails?: string[];

  /** Array de fechas de asignación (Timestamp de Firebase) */
  assignedDates?: Timestamp[];

  /** Array de fechas de vencimiento de préstamos (Timestamp de Firebase) */
  loanExpirationDates?: Timestamp[];

  /** Fecha de creación del libro (Timestamp de Firebase) */
  createdDate?: Timestamp;

  /** Fecha de última edición (Timestamp de Firebase) */
  lastEditedDate?: Timestamp;
}

/**
 * 📝 Interface para crear un nuevo libro (sin ID ni fechas)
 */
export interface CreateBookInput {
  title: string;
  description: string;
  author: string;
  isbn: string;
  categories: string[];
  imageUrl?: string;
  quantity: number;
}

/**
 * ✏️ Interface para editar un libro existente
 */
export interface UpdateBookInput {
  title?: string;
  description?: string;
  author?: string;
  isbn?: string;
  categories?: string[];
  imageUrl?: string;
  quantity?: number;
  status?: 'Disponible' | 'No disponible';
}
