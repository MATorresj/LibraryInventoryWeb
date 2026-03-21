import { Timestamp } from 'firebase/firestore';

/**
 * 🎨 Enum para tipos de notificación (ordenados por prioridad)
 * Exactamente igual al enum NotificationType.kt de la aplicación móvil
 */
export enum NotificationType {
  CRITICAL = 'CRITICAL',      // +7 días vencido
  URGENT = 'URGENT',          // 1-6 días vencido
  DUE_TODAY = 'DUE_TODAY',    // Vence hoy
  UPCOMING = 'UPCOMING',      // 1-5 días próximos
  INFO = 'INFO'               // Información general
}

/**
 * 🔔 Modelo de notificación para bandeja de entrada del usuario
 * Exactamente igual al modelo NotificationItem.kt
 */
export interface NotificationItem {
  /** ID único de la notificación */
  id: string;

  /** ID del libro relacionado */
  bookId: string;

  /** Título del libro */
  bookTitle: string;

  /** Autor del libro */
  bookAuthor: string;

  /** UID del usuario */
  userId: string;

  /** Nombre del usuario */
  userName: string;

  /** Días hasta vencimiento (positivo = próximo, negativo = vencido, 0 = hoy) */
  daysUntilDue: number;

  /** Fecha de vencimiento del préstamo */
  expirationDate: Timestamp | null;

  /** Tipo de notificación según urgencia */
  type: NotificationType;

  /** Si la notificación ha sido leída */
  isRead: boolean;

  /** Timestamp de creación de la notificación */
  timestamp: Timestamp;
}

/**
 * 🎨 Helper para obtener el color de fondo según urgencia
 */
export const getNotificationBackgroundColor = (type: NotificationType): string => {
  switch (type) {
    case NotificationType.CRITICAL:
      return '#FFEBEE';      // Rojo muy claro
    case NotificationType.URGENT:
      return '#FFF3E0';      // Naranja muy claro
    case NotificationType.DUE_TODAY:
      return '#E8F5E8';      // Verde muy claro
    case NotificationType.UPCOMING:
      return '#E3F2FD';      // Azul muy claro
    case NotificationType.INFO:
      return '#F5F5F5';      // Gris muy claro
  }
};

/**
 * 🎯 Helper para obtener el color del texto según urgencia
 */
export const getNotificationTextColor = (type: NotificationType): string => {
  switch (type) {
    case NotificationType.CRITICAL:
      return '#C62828';      // Rojo oscuro
    case NotificationType.URGENT:
      return '#E65100';      // Naranja oscuro
    case NotificationType.DUE_TODAY:
      return '#2E7D32';      // Verde oscuro
    case NotificationType.UPCOMING:
      return '#1565C0';      // Azul oscuro
    case NotificationType.INFO:
      return '#424242';      // Gris oscuro
  }
};

/**
 * ✨ Helper para generar mensaje de notificación
 */
export const getNotificationMessage = (daysUntilDue: number, bookTitle: string): string => {
  if (daysUntilDue > 0) {
    return `Tu préstamo vence en ${daysUntilDue} día${daysUntilDue !== 1 ? 's' : ''} - '${bookTitle}'`;
  } else if (daysUntilDue === 0) {
    return `⚠️ Tu préstamo VENCE HOY - '${bookTitle}'`;
  } else {
    const overdueDays = Math.abs(daysUntilDue);
    return `🔴 Tu préstamo está vencido hace ${overdueDays} día${overdueDays !== 1 ? 's' : ''} - '${bookTitle}'`;
  }
};

/**
 * 🏷️ Helper para generar título de notificación
 */
export const getNotificationTitle = (daysUntilDue: number): string => {
  if (daysUntilDue < -7) {
    return '🚨 CRÍTICO - Devolución Inmediata';
  } else if (daysUntilDue < 0) {
    return '🔴 Libro Vencido';
  } else if (daysUntilDue === 0) {
    return '🔥 Vence HOY';
  } else if (daysUntilDue <= 5) {
    return '⚠️ Próximo Vencimiento';
  } else {
    return 'ℹ️ Información';
  }
};
