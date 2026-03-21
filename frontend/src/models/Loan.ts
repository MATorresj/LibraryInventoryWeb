import { Timestamp } from 'firebase/firestore';

/**
 * 📚 Nivel de urgencia para préstamos
 */
export type UrgencyLevel = 'normal' | 'upcoming' | 'today' | 'overdue' | 'critical';

/**
 * 📝 Modelo de préstamo (helper interface)
 * Esta interface facilita trabajar con los datos de préstamos
 * que están almacenados en arrays dentro del modelo Book
 */
export interface Loan {
  /** ID del libro */
  bookId: string;

  /** Título del libro */
  bookTitle: string;

  /** Autor del libro */
  bookAuthor: string;

  /** URL de la imagen del libro */
  bookImageUrl?: string;

  /** UID del usuario */
  userId: string;

  /** Nombre del usuario */
  userName: string;

  /** Email del usuario */
  userEmail: string;

  /** Fecha de asignación */
  assignedDate: Timestamp;

  /** Fecha de vencimiento */
  expirationDate: Timestamp;

  /** Días hasta vencimiento (negativo si está vencido) */
  daysUntilDue: number;

  /** Si el préstamo está vencido */
  isOverdue: boolean;

  /** Nivel de urgencia */
  urgencyLevel: UrgencyLevel;
}

/**
 * 🎨 Helper para obtener el nivel de urgencia según días restantes
 */
export const getUrgencyLevel = (daysUntilDue: number): UrgencyLevel => {
  if (daysUntilDue < -7) {
    return 'critical';
  } else if (daysUntilDue < 0) {
    return 'overdue';
  } else if (daysUntilDue === 0) {
    return 'today';
  } else if (daysUntilDue <= 5) {
    return 'upcoming';
  } else {
    return 'normal';
  }
};

/**
 * 🎨 Helper para obtener color según nivel de urgencia
 */
export const getUrgencyColor = (urgencyLevel: UrgencyLevel): string => {
  switch (urgencyLevel) {
    case 'critical':
      return '#C62828';  // Rojo oscuro
    case 'overdue':
      return '#F44336';  // Rojo
    case 'today':
      return '#FF9800';  // Naranja
    case 'upcoming':
      return '#FFC107';  // Amarillo
    case 'normal':
      return '#4CAF50';  // Verde
  }
};

/**
 * 🎨 Helper para obtener color de fondo según nivel de urgencia
 */
export const getUrgencyBackgroundColor = (urgencyLevel: UrgencyLevel): string => {
  switch (urgencyLevel) {
    case 'critical':
      return '#FFEBEE';  // Rojo muy claro
    case 'overdue':
      return '#FFCDD2';  // Rojo claro
    case 'today':
      return '#FFF3E0';  // Naranja claro
    case 'upcoming':
      return '#FFF9C4';  // Amarillo claro
    case 'normal':
      return '#E8F5E9';  // Verde claro
  }
};

/**
 * ✨ Helper para generar mensaje según días restantes
 */
export const getLoanStatusMessage = (daysUntilDue: number): string => {
  if (daysUntilDue < -7) {
    const overdueDays = Math.abs(daysUntilDue);
    return `CRÍTICO: Vencido hace ${overdueDays} días`;
  } else if (daysUntilDue < 0) {
    const overdueDays = Math.abs(daysUntilDue);
    return `Vencido hace ${overdueDays} día${overdueDays !== 1 ? 's' : ''}`;
  } else if (daysUntilDue === 0) {
    return 'Vence HOY';
  } else if (daysUntilDue === 1) {
    return 'Vence mañana';
  } else if (daysUntilDue <= 5) {
    return `Vence en ${daysUntilDue} días`;
  } else {
    return `Vence en ${daysUntilDue} días`;
  }
};

/**
 * 📅 Helper para calcular días hasta vencimiento
 */
export const calculateDaysUntilDue = (expirationDate: Timestamp): number => {
  const now = new Date();
  const expDate = expirationDate.toDate();
  const diffTime = expDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};
