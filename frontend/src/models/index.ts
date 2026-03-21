/**
 * 📦 Exportación centralizada de todos los modelos
 * Permite importar múltiples modelos desde un solo lugar
 *
 * Ejemplo de uso:
 * import { Book, User, Loan } from '@models';
 */

// Book models
export type { Book, CreateBookInput, UpdateBookInput } from './Book';

// User models
export type { User, CreateUserInput, UpdateUserInput, AuthUser } from './User';

// Notification models
export {
  NotificationType,
  getNotificationBackgroundColor,
  getNotificationTextColor,
  getNotificationMessage,
  getNotificationTitle,
} from './NotificationItem';
export type { NotificationItem } from './NotificationItem';

// Loan models
export {
  getUrgencyLevel,
  getUrgencyColor,
  getUrgencyBackgroundColor,
  getLoanStatusMessage,
  calculateDaysUntilDue,
} from './Loan';
export type { Loan, UrgencyLevel } from './Loan';
